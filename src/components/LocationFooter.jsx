export default function LocationFooter({ lang, ui, contact, hours, image, onOpenPolicy }) {
  return (
    <footer id="location" className="scroll-mt-[4.5rem] bg-alabaster">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div className="overflow-hidden rounded-[2rem] border border-sand bg-white">
          <div className="relative h-56 overflow-hidden sm:h-64">
            <img src={image} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-espresso/35" />
          </div>
          <div className="border-b border-sand px-6 py-4 text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-terracotta uppercase">
              {ui.mapLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-espresso">{contact.address[lang]}</p>
          </div>
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                {ui.locationEyebrow}
              </p>
              <h2 className="font-display mt-1 text-2xl text-espresso">{ui.locationTitle}</h2>
              <p className="mt-2 text-sm text-espresso/70">{ui.locationLead}</p>
            </div>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-espresso px-5 py-2.5 text-sm font-semibold text-espresso transition hover:bg-espresso hover:text-alabaster"
            >
              {ui.getDirections}
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-sand bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl text-espresso">{ui.hoursTitle}</h2>
          <ul className="mt-6 space-y-4">
            {hours.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-4 border-b border-sand pb-4 last:border-0 last:pb-0"
              >
                <span className="font-medium text-espresso">{entry.label[lang]}</span>
                <span className="text-sm text-espresso/75">{entry.value[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-sand bg-espresso text-alabaster">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
            <p>
              {ui.footerCr} {contact.crNumber}
            </p>
            <p>
              {ui.footerLicense} {contact.ecommerceLicense}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <button
              type="button"
              data-testid="open-terms"
              onClick={() => onOpenPolicy('terms')}
              className="underline-offset-4 hover:underline"
            >
              {ui.terms}
            </button>
            <button
              type="button"
              data-testid="open-privacy"
              onClick={() => onOpenPolicy('privacy')}
              className="underline-offset-4 hover:underline"
            >
              {ui.privacy}
            </button>
          </div>
          <p className="text-alabaster/70">{ui.credit}</p>
        </div>
      </div>
    </footer>
  )
}
