# Credit Samadhaan · Loan EMI Calculator

A responsive React calculator for fixed-rate loans in INR. Enter the principal, annual interest rate and tenure in months to see monthly EMI, total interest and total repayment.

## Run locally

```sh
npm install
npm run dev
```

## Verify

```sh
node --test loan.test.js
npm run build
```

Calculations assume monthly payments and a fixed annual rate. Fees and other charges are excluded. Amounts displayed are rounded to the nearest rupee.
