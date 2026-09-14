function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function impactBasket(basket) {
  if (!basket?.animate || prefersReducedMotion()) return

  basket.animate(
    [
      { transform: 'translate3d(0,0,0) scale(1)' },
      { transform: 'translate3d(3px,-5px,0) scale(1.12)', offset: 0.34 },
      { transform: 'translate3d(-1px,1px,0) scale(.98)', offset: 0.64 },
      { transform: 'translate3d(0,0,0) scale(1)' },
    ],
    { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' },
  )

  const ring = document.createElement('span')
  ring.className = 'basket-impact-ring'
  basket.appendChild(ring)
  ring.animate(
    [
      { opacity: 0.8, transform: 'scale(.7)' },
      { opacity: 0, transform: 'scale(1.9)' },
    ],
    { duration: 520, easing: 'ease-out' },
  ).finished.finally(() => ring.remove())
}

export function flyProductToBasket(sourceImage) {
  if (typeof document === 'undefined') return
  const basket = document.querySelector('[data-basket-target]')
  if (!basket) return

  if (!sourceImage || prefersReducedMotion()) {
    impactBasket(basket)
    return
  }

  const from = sourceImage.getBoundingClientRect()
  const to = basket.getBoundingClientRect()
  if (!from.width || !from.height || !to.width || !to.height) {
    impactBasket(basket)
    return
  }

  const startSize = Math.min(118, Math.max(72, from.width * 0.34))
  const aspect = from.width / from.height || 1
  const startWidth = startSize
  const startHeight = startSize / aspect
  const startX = from.left + from.width / 2 - startWidth / 2
  const startY = from.top + from.height / 2 - startHeight / 2
  const endX = to.left + to.width / 2 - startWidth / 2
  const endY = to.top + to.height / 2 - startHeight / 2
  const dx = endX - startX
  const dy = endY - startY
  const arcY = Math.min(-88, dy * 0.34 - 72)

  const flyer = document.createElement('img')
  flyer.src = sourceImage.currentSrc || sourceImage.src
  flyer.alt = ''
  flyer.className = 'basket-product-flyer'
  Object.assign(flyer.style, {
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${startWidth}px`,
    height: `${startHeight}px`,
  })
  document.body.appendChild(flyer)

  const animation = flyer.animate(
    [
      { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)', opacity: 1 },
      { transform: `translate3d(${dx * 0.48}px,${dy * 0.45 + arcY}px,0) rotate(7deg) scale(.72)`, opacity: 1, offset: 0.52 },
      { transform: `translate3d(${dx}px,${dy}px,0) rotate(15deg) scale(.18)`, opacity: 0 },
    ],
    { duration: 620, easing: 'cubic-bezier(.66,.04,.86,.33)', fill: 'forwards' },
  )

  animation.finished
    .catch(() => {})
    .finally(() => {
      flyer.remove()
      impactBasket(basket)
    })
}
