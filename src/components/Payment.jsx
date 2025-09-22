import React, { useState } from 'react'
import QRScanner from './QRScanner'
import PinModal from './PinModal'

export default function Payment({ balance, onCancel, onSuccess }) {
  const [mode, setMode] = useState('amount') // 'amount' | 'scan'
  const [amount, setAmount] = useState('')
  const [qrValue, setQrValue] = useState(null)
  const [isPinOpen, setIsPinOpen] = useState(false)
  const [error, setError] = useState('')

  const openPin = () => {
    if (!amount || Number(amount) <= 0) {
      setError('Enter a valid amount')
      return
    }
    setError('')
    setIsPinOpen(true)
  }

  return (
    <div className="page">
      <header className="topbar">
        <button className="btn ghost" onClick={onCancel}>
          Back
        </button>
        <div>Payment</div>
        <div style={{ width: 60 }} />
      </header>

      <main className="card">
        <div className="seg">
          <button
            className={mode === 'amount' ? 'seg-btn active' : 'seg-btn'}
            onClick={() => setMode('amount')}
          >
            Enter Amount
          </button>
          <button
            className={mode === 'scan' ? 'seg-btn active' : 'seg-btn'}
            onClick={() => setMode('scan')}
          >
            Scan QR
          </button>
        </div>

        {mode === 'amount' && (
          <div>
            <label className="label">Amount (₹)</label>
            <input
              className="input"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />

            <div className="muted small">Paying from your wallet balance.</div>

            {error && <div className="error">{error}</div>}

            <div className="actions">
              <button className="btn" onClick={onCancel}>
                Cancel
              </button>
              <button className="btn primary" onClick={openPin}>
                Proceed to Pay
              </button>
            </div>
          </div>
        )}

        {mode === 'scan' && (
          <QRScanner
            onDetected={(data) => {
              setQrValue(data)
              const found = (data || '').match(/(\d+[,.]?\d*)/)
              if (found) setAmount(found[0].replace(',', ''))
            }}
          />
        )}

        {qrValue && (
          <div className="card small">
            <strong>Scanned:</strong>
            <div className="muted">{qrValue}</div>
            <div className="muted">Auto-filled amount: ₹ {amount || '0.00'}</div>
            <div className="actions">
              <button className="btn" onClick={() => setQrValue(null)}>
                Clear
              </button>
              <button
                className="btn primary"
                onClick={() => {
                  if (!amount || Number(amount) <= 0) {
                    setError('Enter/confirm amount first')
                    return
                  }
                  setIsPinOpen(true)
                }}
              >
                Pay {amount && `₹ ${Number(amount).toFixed(2)}`}
              </button>
            </div>
          </div>
        )}
      </main>

      {isPinOpen && (
        <PinModal
          amount={Number(amount)}
          onClose={() => setIsPinOpen(false)}
          onVerified={() => {
            setIsPinOpen(false)
            showSuccessOverlay(Number(amount), onSuccess)
          }}
        />
      )}
    </div>
  )
}

function showSuccessOverlay(amount, onSuccess) {
  const container = document.createElement('div')
  container.className = 'success-overlay'
  container.innerHTML = `
    <div class="success-card">
      <h2>Transaction Successful</h2>
      <p>Amount sent: ₹ ${amount.toFixed(2)}</p>
      <button id="doneBtn" class="btn primary">Done</button>
    </div>
  `
  document.body.appendChild(container)
  const btn = document.getElementById('doneBtn')
  btn?.addEventListener('click', () => {
    document.body.removeChild(container)
    onSuccess(amount)
  })
}
