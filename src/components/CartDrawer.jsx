import { formatOmr } from '../lib/money.js'

export default function CartDrawer({
  open,
  lang,
  ui,
  cart,
  menuById,
  subtotalBaisa,
  fulfillment,
  note,
  orderHref,
  onClose,
  onFulfillment,
  onNote,
  onQty,
  onRemove,
}) {
  return (
    <div
      className={`fixed inset-0 z-50 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label={ui.closeCart}
        onClick={onClose}
        className={`absolute inset-0 bg-espresso/40 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        data-testid="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`drawer-panel absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-alabaster shadow-2xl ${
          open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-sand px-5 py-4">
          <h2 id="cart-title" className="font-display text-2xl text-espresso">
            {ui.cartTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-sand px-3 py-1.5 text-sm text-espresso/80 hover:border-terracotta"
          >
            {ui.close}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-sand bg-cream px-4 py-8 text-center text-sm text-espresso/70">
              {ui.cartEmpty}
            </p>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => {
                const menuItem = menuById[item.id]
                if (!menuItem) return null
                return (
                  <li
                    key={item.id}
                    data-testid={`cart-item-${item.id}`}
                    className="flex gap-3 rounded-2xl border border-sand bg-white p-3"
                  >
                    <img
                      src={menuItem.image}
                      alt=""
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-espresso">{menuItem.name[lang]}</p>
                        <p className="text-sm font-semibold text-terracotta">
                          {formatOmr(menuItem.priceBaisa * item.qty, lang)}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-sand">
                          <button
                            type="button"
                            data-testid={`qty-dec-${item.id}`}
                            aria-label={ui.decrease}
                            onClick={() => onQty(item.id, item.qty - 1)}
                            className="h-8 w-8 text-lg leading-none text-espresso"
                          >
                            −
                          </button>
                          <span
                            data-testid={`qty-${item.id}`}
                            className="min-w-6 text-center text-sm font-semibold"
                          >
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            data-testid={`qty-inc-${item.id}`}
                            aria-label={ui.increase}
                            onClick={() => onQty(item.id, item.qty + 1)}
                            className="h-8 w-8 text-lg leading-none text-espresso"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          data-testid={`remove-${item.id}`}
                          onClick={() => onRemove(item.id)}
                          className="text-xs font-medium text-espresso/60 underline-offset-2 hover:text-terracotta hover:underline"
                        >
                          {ui.remove}
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-sand bg-cream/70 px-5 py-4">
          <fieldset className="mb-4">
            <legend className="mb-2 text-xs font-semibold tracking-[0.16em] text-espresso/60 uppercase">
              {ui.fulfillment}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'pickup', label: ui.pickup },
                { id: 'delivery', label: ui.delivery },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  data-testid={`fulfillment-${option.id}`}
                  onClick={() => onFulfillment(option.id)}
                  className={`rounded-2xl border px-3 py-2.5 text-sm font-medium transition ${
                    fulfillment === option.id
                      ? 'border-espresso bg-espresso text-alabaster'
                      : 'border-sand bg-white text-espresso/80'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mb-4 block">
            <span className="mb-2 block text-xs font-semibold tracking-[0.16em] text-espresso/60 uppercase">
              {ui.noteLabel}
            </span>
            <textarea
              data-testid="order-note"
              value={note}
              onChange={(event) => onNote(event.target.value)}
              placeholder={ui.notePlaceholder}
              rows={2}
              className="w-full resize-none rounded-2xl border border-sand bg-white px-3 py-2.5 text-sm text-espresso outline-none focus:border-terracotta"
            />
          </label>

          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="font-medium text-espresso/70">{ui.subtotal}</span>
            <span data-testid="cart-subtotal" className="font-display text-xl text-espresso">
              {formatOmr(subtotalBaisa, lang)}
            </span>
          </div>

          {cart.length === 0 ? (
            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center rounded-full bg-espresso/40 px-4 py-3 text-sm font-semibold text-alabaster"
            >
              {ui.sendWhatsApp}
            </button>
          ) : (
            <a
              href={orderHref}
              data-testid="whatsapp-order"
              className="flex w-full items-center justify-center rounded-full bg-terracotta px-4 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
            >
              {ui.sendWhatsApp}
            </a>
          )}
        </div>
      </aside>
    </div>
  )
}
