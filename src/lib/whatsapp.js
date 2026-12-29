import { formatOmr } from './money.js'

export function whatsappUrl(phone, text) {
  const digits = String(phone).replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export function buildOrderMessage({ lang, ui, cart, menuById, fulfillment, note, totalBaisa }) {
  const lines = [ui.orderHeader, '────────']

  for (const item of cart) {
    const menuItem = menuById[item.id]
    if (!menuItem) continue
    const lineTotal = menuItem.priceBaisa * item.qty
    lines.push(`${item.qty} × ${menuItem.name[lang]} — ${formatOmr(lineTotal, lang)}`)
  }

  lines.push('────────')
  lines.push(
    `${ui.orderFulfillment}: ${fulfillment === 'delivery' ? ui.delivery : ui.pickup}`,
  )
  if (note.trim()) {
    lines.push(`${ui.orderNote}: ${note.trim()}`)
  }
  lines.push(`${ui.orderTotal}: ${formatOmr(totalBaisa, lang)}`)
  return lines.join('\n')
}
