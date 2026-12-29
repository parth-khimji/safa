export default function Header({
  lang,
  ui,
  brand,
  cartCount,
  mobileOpen,
  onToggleMobile,
  onToggleLang,
  onOpenCart,
}) {
  const links = [
    { href: '#menu', label: ui.navMenu },
    { href: '#catering', label: ui.navCatering },
    { href: '#location', label: ui.navLocation },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-alabaster">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-espresso text-sm font-semibold tracking-wide text-alabaster">
            {brand.short[lang]}
          </span>
          <span className="min-w-0">
            <span className="font-display block truncate text-lg leading-tight text-espresso sm:hidden">
              {brand.short[lang]}
            </span>
            <span className="font-display hidden truncate text-lg leading-tight text-espresso sm:block">
              {brand.name[lang]}
            </span>
            <span className="hidden truncate text-[11px] tracking-[0.16em] text-terracotta uppercase sm:block">
              {brand.tagline[lang]}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-espresso/80 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-terracotta">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex overflow-hidden rounded-full border border-sand bg-cream text-xs font-semibold"
            role="group"
            aria-label={ui.languageToggle}
            data-testid="lang-toggle"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              aria-label={ui.switchToEnglish}
              className={`px-2.5 py-1.5 transition ${
                lang === 'en' ? 'bg-espresso text-alabaster' : 'text-espresso/70 hover:text-espresso'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('ar')}
              aria-pressed={lang === 'ar'}
              aria-label={ui.switchToArabic}
              className={`px-2.5 py-1.5 transition ${
                lang === 'ar' ? 'bg-espresso text-alabaster' : 'text-espresso/70 hover:text-espresso'
              }`}
            >
              عربي
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            data-testid="cart-button"
            aria-label={ui.openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-sand bg-white text-espresso transition hover:border-terracotta hover:text-terracotta"
          >
            <CartIcon />
            {cartCount > 0 && (
              <span
                data-testid="cart-count"
                className="absolute -top-1 -end-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta px-1 text-[11px] font-semibold text-white"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-sand md:hidden"
            onClick={onToggleMobile}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? ui.closeMenu : ui.openMenu}
          >
            <span className="sr-only">{mobileOpen ? ui.closeMenu : ui.openMenu}</span>
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-4 bg-espresso" />
              <span className="block h-0.5 w-4 bg-espresso" />
              <span className="block h-0.5 w-4 bg-espresso" />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-sand px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2 text-sm font-medium">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onToggleMobile}
                className="rounded-xl px-3 py-2 hover:bg-cream"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.6L5.2 4H3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="20" r="1.3" fill="currentColor" />
      <circle cx="17" cy="20" r="1.3" fill="currentColor" />
    </svg>
  )
}
