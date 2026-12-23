import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateLoan, validateLoan } from './src/loan.js'

test('calculates a standard fixed-rate loan', () => {
  const result = calculateLoan({ amount: '500000', rate: '10', months: '60' })
  assert.ok(Math.abs(result.emi - 10623.52) < 0.02)
  assert.ok(Math.abs(result.total - 500000 - result.interest) < 0.001)
})
test('supports zero interest', () => {
  assert.deepEqual(calculateLoan({ amount: '1200', rate: '0', months: '12' }), { emi: 100, total: 1200, interest: 0 })
})
test('rejects invalid inputs', () => {
  assert.equal(Object.keys(validateLoan({ amount: '-1', rate: '', months: '1.5' })).length, 3)
})
