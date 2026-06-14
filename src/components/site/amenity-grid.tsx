import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { ImagePlaceholder } from "@/components/site/image-placeholder";
import type { AmenityItem } from "@/lib/content";

/** Responsive grid of amenity cards with image placeholders. */
export function AmenityGrid({ items }: { items: AmenityItem[] }) {
  return (
    <Stagger className="grid grid-cols-1 border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <StaggerItem key={item.index}>
          <div className="group flex h-full flex-col border-b border-r border-hairline p-7 transition-colors duration-500 hover:bg-raised">
            <ImagePlaceholder
              label={item.name}
              className="mb-6 aspect-[16/10] w-full"
            />
            <span className="font-num text-sm tracking-[0.1em] text-gold">
              {item.index}
            </span>
            <h3 className="mt-3 font-serif text-2xl font-medium text-bone">
              {item.name}
            </h3>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
              {item.blurb}
            </p>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
