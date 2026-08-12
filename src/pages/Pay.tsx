import { FormEvent, useState } from 'react'
import { company } from '../data/company'

export function Pay() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <div className="grid min-h-screen gap-16 px-5 pb-28 pt-32 md:grid-cols-12 md:px-10">
      <div className="md:col-span-5">
        <p className="label">Billing</p>
        <h1 className="mt-3 font-display text-5xl tracking-wide md:text-7xl">Pay an invoice.</h1>
        <p className="mt-5 text-lg text-paper/75">
          Use this page for scheduled payments. Put the invoice ID in the form so we can match
          it to the account. Questions about a balance go to the office, not the emergency line.
        </p>
        <p className="mt-8 text-sm text-paper/65">
          Office{' '}
          <a href={`tel:${company.officeTel}`} className="text-tiger">
            {company.office}
          </a>
        </p>
      </div>

      <div className="md:col-span-6 md:col-start-7">
        {sent ? (
          <div className="border border-tiger/50 bg-tiger/10 p-8">
            <p className="font-display text-4xl tracking-wide text-tiger">Logged.</p>
            <p className="mt-3 text-paper/75">
              We have the invoice details. You will get confirmation once the payment posts.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 text-[0.72rem] uppercase tracking-[0.16em] text-tiger"
            >
              Another invoice
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-1" noValidate>
            <label className="block">
              <span className="label">Invoice ID</span>
              <input name="invoice" required placeholder="TS-0000" />
            </label>
            <label className="block">
              <span className="label">Description</span>
              <input name="description" required placeholder="Account or site name" />
            </label>
            <label className="block">
              <span className="label">Amount (USD)</span>
              <input name="amount" type="number" min="1" step="0.01" required placeholder="0.00" />
            </label>
            <label className="block">
              <span className="label">Payer email</span>
              <input name="email" type="email" required autoComplete="email" placeholder="billing@company.com" />
            </label>
            <button
              type="submit"
              className="mt-6 bg-tiger px-6 py-3.5 text-[0.72rem] uppercase tracking-[0.16em] text-ink"
            >
              Submit payment details
            </button>
            <p className="pt-4 text-xs text-steel">
              This form records the invoice. Live card processing can be wired to your processor
              when you are ready.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
