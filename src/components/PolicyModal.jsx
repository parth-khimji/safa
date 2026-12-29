export default function PolicyModal({ policy, lang, ui, onClose }) {
  if (!policy) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label={ui.close}
        onClick={onClose}
        className="absolute inset-0 bg-espresso/45"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-title"
        data-testid="policy-modal"
        className="relative max-h-[85svh] w-full max-w-lg overflow-y-auto rounded-3xl border border-sand bg-alabaster p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="policy-title" className="font-display text-2xl text-espresso">
            {policy.title[lang]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-sand px-3 py-1.5 text-sm text-espresso/80"
          >
            {ui.close}
          </button>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-espresso/75">
          {policy.body[lang].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  )
}
