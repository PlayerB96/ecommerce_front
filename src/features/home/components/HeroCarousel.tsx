import type { HeroSlide } from "@/mocks/home";
import { siteContainerClass } from "@/shared/ui/siteContainer";
import Image from "next/image";

type HeroCarouselProps = {
  slides: HeroSlide[];
};

/** Banner estático del home. Recibe `slides` por compatibilidad; solo usa el primero. */
export function HeroCarousel({ slides }: HeroCarouselProps) {
  const slide = slides[0];
  if (!slide) return null;

  return (
    <section
      aria-label="Destacado"
      className="relative -mt-[8.25rem] overflow-hidden bg-brand-black lg:-mt-[6.25rem]"
    >
      {/* Ratio nativo del banner: 1024×224 */}
      <div className="relative aspect-[1024/224] w-full">
        <Image
          src={slide.imageUrl}
          alt={slide.imageAlt}
          width={1024}
          height={224}
          priority
          quality={100}
          sizes="100vw"
          unoptimized
          className="h-full w-full object-cover object-center brightness-[1.15]"
        />
        <div className="absolute inset-0 bg-brand-black/10" aria-hidden />
        <div className="absolute inset-0 flex items-end justify-center pb-6 sm:pb-8">
          <div
            className={`${siteContainerClass} text-center text-brand-white`}
          >
            <h2 className="font-sans text-2xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {slide.title}
            </h2>
            {slide.subtitle ? (
              <p className="mx-auto mt-2 max-w-xl font-serif text-sm italic text-brand-white/90 sm:mt-3 sm:text-base lg:text-lg">
                {slide.subtitle}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
