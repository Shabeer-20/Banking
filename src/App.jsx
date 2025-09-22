import React, { useState } from 'react'
import Login from './components/Login'
import Home from './components/Home'
import Payment from './components/Payment'
import "./App.css"

export default function App() {
  const [user, setUser] = useState(null)
  const [balance, setBalance] = useState(1000)
  const [page, setPage] = useState('login') // 'login' | 'home' | 'payment'

  if (page === 'login') {
    return <Login onLogin={(u) => { setUser(u); setPage('home') }} />
  }

  if (page === 'home') {
    return (
      <Home
        user={user}
        balance={balance}
        onPay={() => setPage('payment')}
        onLogout={() => { setUser(null); setPage('login') }}
      />
    )
  }

  if (page === 'payment') {
    return (
      <Payment
        balance={balance}
        onCancel={() => setPage('home')}
        onSuccess={(amt) => {
          setBalance((b) => b - amt)
          setPage('home')
        }}
      />
    )
  }

  return null
}
