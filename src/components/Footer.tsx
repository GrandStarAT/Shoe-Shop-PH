import React, { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Logo } from './Logo'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer
      id="footer"
      className="bg-[#070709] text-white border-t border-white/10 pt-20 pb-10 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 space-y-5">
            <Logo size={54} showText />
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Curated basketball performance footwear in Manila. Built for players,
              collectors, and minimalists who move with intent.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              {['hero', 'showcase', 'catalog', 'craft'].map((id) => (
                <li key={id}>
                  <button
                    onClick={() =>
                      document
                        .getElementById(id)
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="uppercase tracking-[0.16em] text-xs hover:text-white transition-colors"
                  >
                    {id === 'catalog' ? 'Archive' : id}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500 mb-4">
              Drop Alerts
            </p>
            <p className="text-sm text-zinc-400 mb-4">
              Get notified first when new RedTape, Adidas, Reebok, and Crivit pairs land.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/50"
              />
              <button
                type="submit"
                className="rounded-full bg-white text-black px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] hover:bg-zinc-200 transition-colors inline-flex items-center gap-1"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Joined</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-zinc-500">
          <span>&copy; 2026 Premium Export Shoes. All rights reserved.</span>
          <span>Manila &bull; Black / White / Gray / Silver</span>
        </div>
      </div>
    </footer>
  )
}
