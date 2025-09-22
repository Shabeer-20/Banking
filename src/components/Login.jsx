import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="card center">
      <h1 className="brand">BANKING</h1>
      <p className="muted">Sign in to continue</p>

      <label className="label">Email</label>
      <input
        className="input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />

      <label className="label">Password</label>
      <input
        className="input"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      />

      <button
        className="btn primary"
        onClick={() => onLogin({ name: email || 'Guest' })}
      >
        Login
      </button>

      <small className="muted">Use any credentials — this is a demo</small>
    </div>
  )
}
