export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-8">
      <p className="label">[ The Lux Club ]</p>
      <h1 className="font-serif text-6xl font-medium text-bone">
        Train like it&rsquo;s <em className="text-gold italic">sacred.</em>
      </h1>
      <p className="font-mono text-xs tracking-[0.22em] uppercase text-emerald-light">
        LIFT · RUN · FIGHT · FLY · STRETCH · RECOVER
      </p>
      <span className="font-num text-8xl text-bone">06</span>
      <span className="font-display text-2xl tracking-[0.04em] text-bone">
        GRITFIT
      </span>
    </main>
  );
}
