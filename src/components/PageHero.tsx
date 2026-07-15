interface PageHeroProps {
  title: string;
  description?: string;
}

export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-pick-green-500/15 blur-3xl" />
        <div className="absolute -right-32 top-1/2 h-64 w-64 rounded-full bg-pick-green-400/10 blur-3xl" />
      </div>

      <div className="container-custom relative z-10 px-4 text-center sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-pick-gray-400 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
