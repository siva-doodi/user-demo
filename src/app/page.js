'use client'

import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const [cookieValue, setCookieValue] = useState("")

  const setCookie = async () => {
    await fetch("/api/cookies", { method: "POST" })
    alert("Cookie Stored ✅")
  }

  const getCookie = async () => {
    const res = await fetch("/api/cookies")
    const data = await res.json()
    setCookieValue(data.cookie || "No cookie found")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">

        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Cookie Example 🍪
          </h1>

          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Click the buttons below to store and read a cookie.
          </p>

          {/* 🔘 Buttons */}
          <div className="flex gap-4">
            <button
              onClick={setCookie}
              className="rounded-full bg-black px-6 py-2 text-white hover:bg-zinc-800"
            >
              Set Cookie
            </button>

            <button
              onClick={getCookie}
              className="rounded-full border px-6 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Get Cookie
            </button>
          </div>

          {/* 🍪 Cookie value */}
          {cookieValue && (
            <p className="text-sm text-zinc-700 dark:text-zinc-300">
              <strong>Cookie Value:</strong> {cookieValue}
            </p>
          )}
        </div>

      </main>
    </div>
  )
}
