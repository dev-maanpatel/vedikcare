// Delivery rules shared by the pincode check and the checkout form.

const PINCODE = /^[1-9][0-9]{5}$/

// VedikCare currently delivers within Gujarat only. Gujarat pincodes start with 36–39.
// This is a quick first check; the courier confirms delivery when the order is placed.
const GUJARAT = /^3[6-9]/

export const isValidPincode = (value) => PINCODE.test(value)

export const deliversTo = (value) => isValidPincode(value) && GUJARAT.test(value)

export const notDeliveredMessage = (value) => `Sorry, we don’t deliver to ${value} yet. For now we deliver only within Gujarat.`
