export function formatOmr(baisa, lang) {
  const amount = (baisa / 1000).toFixed(3)
  return lang === 'ar' ? `${amount} ر.ع` : `OMR ${amount}`
}

export function cartCount(cart) {
  return cart.reduce((sum, item) => sum + item.qty, 0)
}

export function cartSubtotalBaisa(cart, menuById) {
  return cart.reduce((sum, item) => {
    const menuItem = menuById[item.id]
    return sum + (menuItem ? menuItem.priceBaisa * item.qty : 0)
  }, 0)
}
