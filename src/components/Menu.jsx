import { formatOmr } from '../lib/money.js'

export default function Menu({
  lang,
  ui,
  categories,
  tags,
  items,
  category,
  onCategoryChange,
  onAdd,
}) {
  const visible = category === 'all' ? items : items.filter((item) => item.category === category)

  return (
    <section id="menu" className="scroll-mt-[4.5rem] bg-alabaster px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
          {ui.menuEyebrow}
        </p>
        <h2 className="font-display mt-2 text-3xl text-espresso sm:text-4xl">{ui.menuTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-espresso/70 sm:text-base">
          {ui.menuLead}
        </p>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label={ui.menuTitle}
        >
          {categories.map((entry) => {
            const active = entry.id === category
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`filter-${entry.id}`}
                onClick={() => onCategoryChange(entry.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? 'border-espresso bg-espresso text-alabaster'
                    : 'border-sand bg-white text-espresso/80 hover:border-terracotta hover:text-terracotta'
                }`}
              >
                {entry.label[lang]}
              </button>
            )
          })}
        </div>

        <div
          key={category}
          className="menu-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="menu-grid"
        >
          {visible.map((item) => (
            <article
              key={item.id}
              data-testid={`item-${item.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-white shadow-[0_10px_30px_-24px_rgba(44,30,22,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(44,30,22,0.5)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name[lang]}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tagId) => (
                    <span
                      key={tagId}
                      className="rounded-full bg-alabaster/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-espresso"
                    >
                      {tags[tagId][lang]}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl leading-snug text-espresso">
                    {item.name[lang]}
                  </h3>
                  <p
                    className="shrink-0 text-sm font-semibold text-terracotta"
                    data-testid={`price-${item.id}`}
                  >
                    {formatOmr(item.priceBaisa, lang)}
                  </p>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-espresso/70">
                  {item.description[lang]}
                </p>
                <button
                  type="button"
                  data-testid={`add-${item.id}`}
                  onClick={() => onAdd(item)}
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-espresso px-4 py-2.5 text-sm font-semibold text-alabaster transition hover:bg-terracotta"
                >
                  {ui.addToOrder}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
