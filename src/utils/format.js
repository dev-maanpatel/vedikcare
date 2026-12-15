const rupee = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

const exact = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

// Whole amounts such as the MRP read as ₹2,799; amounts with paise keep both decimals.
export const formatPrice = (value) => (Number.isInteger(value) ? rupee.format(value) : exact.format(value))

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
