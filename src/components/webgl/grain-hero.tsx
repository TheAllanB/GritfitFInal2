"use client";

import { useEffect, useRef } from "react";
import { Renderer, Triangle, Program, Mesh, Vec2 } from "ogl";
import { prefersReducedMotion } from "@/components/providers/motion-config";

const vertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = uv * vec2(aspect, 1.0);

    // emerald glow toward the top-right, drifting slowly
    vec2 center = vec2(0.78 * aspect, 1.04);
    center.x += sin(uTime * 0.12) * 0.03;
    center.y += cos(uTime * 0.09) * 0.02;
    float d = distance(p, center);
    float glow = smoothstep(1.15, 0.0, d);

    vec3 ink = vec3(0.024, 0.043, 0.035);
    vec3 emerald = vec3(0.075, 0.17, 0.135);
    vec3 col = mix(ink, emerald, glow);

    // subtle vertical drift sheen
    col += sin(uTime * 0.15 + uv.y * 3.0) * 0.015 * vec3(0.05, 0.12, 0.09);

    // vignette
    float vig = smoothstep(1.3, 0.2, distance(uv, vec2(0.5)));
    col *= mix(0.72, 1.0, vig);

    // animated film grain
    float grain = hash(uv * uResolution.xy * 0.5 + uTime) * 0.05 - 0.025;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * GPU grain hero: a slow-drifting emerald→ink gradient mesh with animated film
 * grain and vignette, rendered with OGL. A CSS gradient renders underneath for
 * instant paint and as the reduced-motion / no-WebGL fallback. rAF pauses when
 * the hero scrolls offscreen.
 *
 * Import via next/dynamic({ ssr: false }) so OGL stays out of the shared bundle.
 */
export function GrainHero({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: false,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      return; // WebGL unavailable — CSS fallback stays
    }

    const gl = renderer.gl;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new Vec2(1, 1) },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value.set(
        gl.drawingBufferWidth,
        gl.drawingBufferHeight,
      );
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let raf = 0;
    let running = true;
    const loop = (t: number) => {
      if (running) {
        program.uniforms.uTime.value = t * 0.001;
        renderer.render({ scene: mesh });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // pause when offscreen
    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.remove();
      const ext = gl.getExtension("WEBGL_lose_context");
      ext?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
          "radial-gradient(110% 90% at 82% -5%, #123028 0%, #0c1813 40%, #060b09 78%)",
      }}
    />
  );
}
