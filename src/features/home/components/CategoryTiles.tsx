import type { Category } from "@/entities/category";
import type { CategoryImage } from "@/mocks/home";
import { siteContainerClass } from "@/shared/ui/siteContainer";
import Image from "next/image";
import Link from "next/link";

type CategoryTilesProps = {
  categories: Category[];
  images: Record<string, CategoryImage>;
};

export function CategoryTiles({ categories, images }: CategoryTilesProps) {
  const tiles = categories.filter((category) => images[category.slug]);
  if (tiles.length === 0) return null;

  const columns = tiles.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section aria-label="Categorías" className="bg-brand-white">
      <div className={`${siteContainerClass} py-10 sm:py-14`}>
        <ul className={`grid gap-3 sm:gap-4 ${columns}`}>
          {tiles.map((category) => {
            const image = images[category.slug];
            return (
              <li key={category.id}>
                <Link
                  href={`/categoria/${category.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden bg-brand-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                >
                  <Image
                    src={image.imageUrl}
                    alt={image.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-center transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-brand-black/60 to-transparent"
                    aria-hidden
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-brand-white">
                    <span className="font-sans text-2xl font-semibold tracking-tight">
                      {category.name}
                    </span>
                    <span className="border border-brand-white px-4 py-2 font-sans text-xs font-medium transition group-hover:bg-brand-white group-hover:text-brand-black">
                      Ver todo
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
