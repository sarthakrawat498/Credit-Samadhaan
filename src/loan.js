export function validateLoan({ amount, rate, months }) {
  const errors = {}
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0 || Number(amount) > 1e12) errors.amount = 'Enter an amount above 0 and up to 1 trillion.'
  if (rate.trim() === '' || !Number.isFinite(Number(rate)) || Number(rate) < 0 || Number(rate) > 100) errors.rate = 'Enter a rate between 0 and 100%.'
  if (!Number.isInteger(Number(months)) || Number(months) < 1 || Number(months) > 600) errors.months = 'Enter 1–600 whole months.'
  return errors
}

export function calculateLoan(values) {
  if (Object.keys(validateLoan(values)).length) throw new RangeError('Invalid loan inputs')
  const principal = Number(values.amount)
  const months = Number(values.months)
  const r = Number(values.rate) / 1200
  const emi = r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r))
  const total = emi * months
  return { emi, total, interest: Math.max(0, total - principal) }
}
