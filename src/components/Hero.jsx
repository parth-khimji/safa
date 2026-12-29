export default function Hero({ ui, image, orderHref }) {
  return (
    <section id="top" className="relative isolate min-h-[calc(100svh-4.25rem)] overflow-hidden">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/25" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-6xl flex-col justify-end px-4 pb-8 pt-16 sm:px-6 sm:pb-20 sm:pt-28">
        <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-sand uppercase sm:mb-4">
          {ui.heroEyebrow}
        </p>
        <h1 className="font-display max-w-3xl text-[2rem] leading-[1.12] text-alabaster sm:text-6xl">
          {ui.heroTitle}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-alabaster/85 sm:mt-5 sm:text-lg">
          {ui.heroSubtitle}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
          >
            {ui.exploreMenu}
          </a>
          <a
            href={orderHref}
            data-testid="hero-whatsapp"
            className="inline-flex items-center justify-center rounded-full border border-alabaster/40 bg-alabaster/10 px-6 py-3 text-sm font-semibold text-alabaster backdrop-blur-sm transition hover:bg-alabaster/20"
          >
            {ui.orderWhatsApp}
          </a>
        </div>
      </div>
    </section>
  )
}
