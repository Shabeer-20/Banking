import React from 'react'

export default function Home({ user, balance, onPay, onLogout }) {
  return (
    <div className="page">
      <header className="topbar">
        <div>
          <strong>Hi,</strong> {user?.name || 'Guest'}
        </div>
        <button className="btn ghost" onClick={onLogout}>
          Logout
        </button>
      </header>

      <main className="card">
        <h2>Wallet Balance</h2>
        <div className="balance">₹ {balance.toFixed(2)}</div>

        <div className="actions">
          <button className="btn primary large" onClick={onPay}>
            Pay
          </button>
        </div>

        <section className="recent">
          <h3>Recent</h3>
          <p className="muted">No transactions yet — try making a payment</p>
        </section>
      </main>
    </div>
  )
}
