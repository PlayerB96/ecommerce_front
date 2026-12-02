import type { ServiceHighlight } from "@/mocks/home";
import { siteContainerClass } from "@/shared/ui/siteContainer";

type ServiceHighlightsProps = {
  items: ServiceHighlight[];
};

export function ServiceHighlights({ items }: ServiceHighlightsProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Beneficios de comprar online"
      className="border-y border-brand-black/10 bg-brand-white"
    >
      <ul className={`${siteContainerClass} grid grid-cols-2 gap-6 py-8 lg:grid-cols-4`}>
        {items.map((item) => (
          <li key={item.id}>
            <p className="font-sans text-sm font-semibold text-brand-black">
              {item.title}
            </p>
            <p className="mt-1 font-serif text-sm italic text-brand-black/60">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}