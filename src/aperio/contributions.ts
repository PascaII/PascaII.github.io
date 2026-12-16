// Publish and verify the policy and return pages before enabling checkout on the site.
// To stop payments through the direct link, deactivate it in Stripe.
const enabled = true

export const paymentSupport = '/aperio/support/?topic=Payments%20and%20refunds#contact'

// Only a public, live Stripe Payment Link belongs here. The customer chooses the amount at checkout.
const openAmount = 'https://buy.stripe.com/3cI9AVek85MX4EI8as1Jm00'

function paymentLink(raw?: string) {
  if (!raw) return
  const url = new URL(raw)
  if (url.origin !== 'https://buy.stripe.com' || url.username || url.password ||
      !/^\/[a-zA-Z0-9]+$/.test(url.pathname) || url.search || url.hash) {
    throw new Error('Expected a live Stripe Payment Link without tracking parameters')
  }
  return url.href
}

export const checkout = enabled ? paymentLink(openAmount) : undefined
