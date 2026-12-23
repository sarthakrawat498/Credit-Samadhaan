import { useState } from 'react'
import { calculateLoan, validateLoan } from './loan.js'
import './App.css'

const defaults = { amount: '500000', rate: '10', months: '60' }
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const percent = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 })

export default function App() {
  const [values, setValues] = useState(defaults)
  const errors = validateLoan(values)
  const result = Object.keys(errors).length ? null : calculateLoan(values)
  const principalShare = result ? Number(values.amount) / result.total * 100 : 0

  return (
    <div className="app">
      <nav className="topbar" aria-label="Brand">
        <div className="brand"><span className="mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M7 22V15M14 22V10M21 22V6" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg></span>Credit Samadhaan</div>
        <span className="nav-label">Financial tools</span>
      </nav>
      <main className="shell">
        <header className="intro"><div className="eyebrow">LOAN TOOLS <span>/</span> EMI CALCULATOR</div>
          <h1>Loan EMI calculator</h1>
          <p>Plan your monthly payments with a clear breakdown of your loan costs.</p>
        </header>
        <div className="workspace">
          <section className="panel inputs" aria-labelledby="details-title">
            <div className="panel-heading"><div><h2 id="details-title">Loan details</h2><p>Adjust the values to update your estimate.</p></div>
              <button type="button" onClick={() => setValues({ ...defaults })}>Reset</button></div>
            {[
              ['amount', 'Loan amount', '₹', '', '0.01'],
              ['rate', 'Annual interest rate', '', '%', 'any'],
              ['months', 'Loan tenure', '', 'months', '1'],
            ].map(([key, label, prefix, suffix, step]) => <div className="field" key={key}>
              <label htmlFor={key}>{label}</label>
              <div className={'input-wrap' + (errors[key] ? ' invalid' : '')}>
                {prefix && <span aria-hidden="true">{prefix}</span>}
                <input id={key} type="number" step={step} value={values[key]} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? key + '-error' : undefined} onChange={e => setValues(previous => ({ ...previous, [key]: e.target.value }))} />
                {suffix && <span aria-hidden="true">{suffix}</span>}
              </div>
              {errors[key] && <small id={key + '-error'}>{errors[key]}</small>}
            </div>)}
          </section>
          <section className="panel summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Payment estimate</h2>
            <div aria-live="polite" className="estimate">
              <div className="metric-label">Monthly EMI</div>
              <div className="hero-number">{result ? currency.format(result.emi) : '—'}</div>
              <div className="period">per month</div>
              <div className="divider" />
              <h3>Repayment breakdown</h3>
              <div className="bar" aria-hidden="true"><i style={{ width: principalShare + '%' }} /></div>
              <div className="row"><span><b className="dot principal" />Principal</span><strong>{result ? currency.format(Number(values.amount)) : '—'}</strong></div>
              <div className="row"><span><b className="dot interest" />Total interest</span><strong>{result ? currency.format(result.interest) : '—'}</strong></div>
              <div className="row total"><span>Total repayment</span><strong>{result ? currency.format(result.total) : '—'}</strong></div>
              {result && <p className="share">{percent.format(principalShare)}% of repayment is principal.</p>}
            </div>
          </section>
        </div>
        <footer>Estimates assume a fixed annual interest rate and monthly payments. Fees are excluded.</footer>
      </main>
    </div>
  )
}
