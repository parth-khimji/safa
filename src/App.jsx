import { useEffect, useMemo, useState } from 'react'
import site from './data/site.json'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Catering from './components/Catering.jsx'
import LocationFooter from './components/LocationFooter.jsx'
import PolicyModal from './components/PolicyModal.jsx'
import Toast from './components/Toast.jsx'
import { cartCount, cartSubtotalBaisa } from './lib/money.js'
import { buildOrderMessage, whatsappUrl } from './lib/whatsapp.js'

const LANG_KEY = 'safa-lang'

export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY)
    return saved === 'ar' ? 'ar' : 'en'
  })
  const [category, setCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [fulfillment, setFulfillment] = useState('pickup')
  const [note, setNote] = useState('')
  const [policyKey, setPolicyKey] = useState(null)
  const [toast, setToast] = useState('')

  const ui = site.ui[lang]
  const menuById = useMemo(
    () => Object.fromEntries(site.menu.map((item) => [item.id, item])),
    [],
  )
  const count = cartCount(cart)
  const subtotalBaisa = cartSubtotalBaisa(cart, menuById)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = ui.pageTitle
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', ui.pageDescription)
    localStorage.setItem(LANG_KEY, lang)
  }, [lang, ui.pageTitle, ui.pageDescription])

  useEffect(() => {
    const locked = cartOpen || Boolean(policyKey)
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [cartOpen, policyKey])

  useEffect(() => {
    function onKey(event) {
      if (event.key === 'Escape') {
        setCartOpen(false)
        setPolicyKey(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  function addItem(item) {
    setCart((current) => {
      const existing = current.find((entry) => entry.id === item.id)
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry,
        )
      }
      return [...current, { id: item.id, qty: 1 }]
    })
    setToast(`${ui.addedToast}: ${item.name[lang]}`)
  }

  function setQty(id, qty) {
    if (qty < 1) {
      setCart((current) => current.filter((entry) => entry.id !== id))
      return
    }
    setCart((current) =>
      current.map((entry) => (entry.id === id ? { ...entry, qty } : entry)),
    )
  }

  const orderMessage = buildOrderMessage({
    lang,
    ui,
    cart,
    menuById,
    fulfillment,
    note,
    totalBaisa: subtotalBaisa,
  })

  const greetingHref = whatsappUrl(site.contact.whatsapp, ui.whatsappGreeting)
  const cateringHref = whatsappUrl(site.contact.whatsapp, ui.whatsappCatering)
  const orderHref = whatsappUrl(site.contact.whatsapp, orderMessage)

  return (
    <div className="min-h-svh bg-alabaster text-espresso">
      <Header
        lang={lang}
        ui={ui}
        brand={site.brand}
        cartCount={count}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((open) => !open)}
        onToggleLang={setLang}
        onOpenCart={() => {
          setMobileOpen(false)
          setToast('')
          setCartOpen(true)
        }}
      />
      <main>
        <Hero ui={ui} image={site.images.hero} orderHref={greetingHref} />
        <Menu
          lang={lang}
          ui={ui}
          categories={site.categories}
          tags={site.tags}
          items={site.menu}
          category={category}
          onCategoryChange={setCategory}
          onAdd={addItem}
        />
        <Catering ui={ui} image={site.images.catering} cateringHref={cateringHref} />
      </main>
      <LocationFooter
        lang={lang}
        ui={ui}
        contact={site.contact}
        hours={site.hours}
        image={site.images.location}
        onOpenPolicy={setPolicyKey}
      />
      <CartDrawer
        open={cartOpen}
        lang={lang}
        ui={ui}
        cart={cart}
        menuById={menuById}
        subtotalBaisa={subtotalBaisa}
        fulfillment={fulfillment}
        note={note}
        orderHref={orderHref}
        onClose={() => setCartOpen(false)}
        onFulfillment={setFulfillment}
        onNote={setNote}
        onQty={setQty}
        onRemove={(id) => setCart((current) => current.filter((entry) => entry.id !== id))}
      />
      <PolicyModal
        policy={policyKey ? site.policies[policyKey] : null}
        lang={lang}
        ui={ui}
        onClose={() => setPolicyKey(null)}
      />
      <Toast message={toast} />
    </div>
  )
}
