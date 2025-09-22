import React, { useState } from 'react'

export default function PinModal({ amount, onClose, onVerified }) {
  const [pin, setPin] = useState('')
  const [err, setErr] = useState('')

  const verify = () => {
    if (pin === '1234') {
      setErr('')
      onVerified()
    } else {
      setErr('Invalid PIN')
    }
  }

  return (
    <div className="modal">
      <div className="modal-card">
        <h3>Enter UPI PIN</h3>
        <p className="muted">To confirm payment of ₹ {amount.toFixed(2)}</p>

        <input
          type="password"
          className="input"
          maxLength={6}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, ''))}
          placeholder="Enter 4-digit PIN"
        />
        {err && <div className="error">{err}</div>}

        <div className="actions">
          <button className="btn" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary" onClick={verify}>
            Verify
          </button>
        </div>
      </div>
    </div>
  )
}
