export default function Catering({ ui, image, cateringHref }) {
  return (
    <section id="catering" className="scroll-mt-[4.5rem] bg-cream px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-sand bg-white lg:grid-cols-2">
        <div className="min-h-64">
          <img src={image} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
            {ui.cateringEyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl leading-tight text-espresso sm:text-4xl">
            {ui.cateringTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-espresso/70 sm:text-base">
            {ui.cateringBody}
          </p>
          <a
            href={cateringHref}
            data-testid="catering-whatsapp"
            className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-alabaster transition hover:bg-terracotta"
          >
            {ui.cateringCta}
          </a>
        </div>
      </div>
    </section>
  )
}
