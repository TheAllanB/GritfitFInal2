import { Hero } from "@/components/site/hero";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { Stagger } from "@/components/motion/reveal";
import { CtaBlock } from "@/components/site/cta-block";
import { testimonials } from "@/lib/content";

export default function TestimonialsPage() {
  return (
    <main>
      <Hero
        kicker={testimonials.kicker}
        coords={testimonials.coords}
        variant="slim"
        grain={false}
        headline={
          <>
            {testimonials.headlineLead}{" "}
            <em className="italic text-gold">{testimonials.headlineAccent}</em>
          </>
        }
        essence={testimonials.intro}
      />

      <section className="px-8 py-20 md:px-12">
        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.list.map((item) => (
            <TestimonialCard key={item.index} item={item} />
          ))}
        </Stagger>
      </section>

      <CtaBlock
        label="Join Them"
        headline="Trusted by professionals, loved by beginners."
        primary={{ label: "Request Membership", href: "/membership" }}
        ghost={{ label: "Meet the Coaches", href: "/train/coaches" }}
      />
    </main>
  );
}
