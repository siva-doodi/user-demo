'use client'
import { useState } from 'react'

export default function CookiePage() {
  const [value, setValue] = useState('')

  const setCookie = async () => {
    await fetch('/api/cookies', { method: 'POST' })
    alert('Cookie set ✅')
  }

  const getCookie = async () => {
    const res = await fetch('/api/cookies')
    const data = await res.json()
    setValue(data.cookie || 'No cookie found')
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Cookie Example 🍪</h1>

      <button onClick={setCookie}>Set Cookie</button>
      <button onClick={getCookie} style={{ marginLeft: 10 }}>
        Get Cookie
      </button>

      <p style={{ marginTop: 20 }}>
        <strong>Cookie Value:</strong> {value}
      </p>
    </div>
  )
}
