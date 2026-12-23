import { useState } from 'react'
import { calculateLoan, validateLoan } from './loan.js'
import './App.css'

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export default function App() {
  const [values, setValues] = useState({ amount: '500000', rate: '10', months: '60' })
  const errors = validateLoan(values)
  const result = Object.keys(errors).length ? null : calculateLoan(values)
  return (
    <main className="shell">
      <header><span className="eyebrow">CREDIT SAMADHAAN</span><h1>Loan EMI calculator</h1><p>Estimate your monthly payment and borrowing cost.</p></header>
      <section className="card" aria-label="Loan calculator">
        <div className="fields">
          {[
            ['amount', 'Loan amount (₹)', '0.01'],
            ['rate', 'Annual interest rate (%)', 'any'],
            ['months', 'Tenure (months)', '1'],
          ].map(([key, label, step]) => <div className="field" key={key}>
            <label htmlFor={key}>{label}</label>
            <input id={key} type="number" step={step} value={values[key]} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? key + '-error' : undefined} onChange={e => setValues({ ...values, [key]: e.target.value })} />
            {errors[key] && <small id={key + '-error'}>{errors[key]}</small>}
          </div>)}
        </div>
        <div className="results" aria-live="polite">
          <div><span>Monthly EMI</span><strong>{result ? currency.format(result.emi) : '—'}</strong></div>
          <div><span>Total interest</span><strong>{result ? currency.format(result.interest) : '—'}</strong></div>
          <div><span>Total repayment</span><strong>{result ? currency.format(result.total) : '—'}</strong></div>
        </div>
      </section>
      <footer>Estimates assume a fixed annual rate and monthly payments.</footer>
    </main>
  )
}
