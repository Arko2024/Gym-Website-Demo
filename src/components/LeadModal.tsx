import { useState, useCallback, useEffect } from 'react'

type ModalView = 'form' | 'success'

type LeadModalProps = {
  isOpen: boolean
  onClose: () => void
}

const FITNESS_GOALS = [
  { value: 'weight-loss', label: 'Weight Loss' },
  { value: 'muscle-gain', label: 'Muscle Gain' },
  { value: 'flexibility', label: 'Flexibility & Yoga' },
  { value: 'general-fitness', label: 'General Fitness' },
]

export function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [view, setView] = useState<ModalView>('form')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [goal, setGoal] = useState('')

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      setView('success')
    },
    []
  )

  const handleClose = useCallback(() => {
    onClose()
    setTimeout(() => setView('form'), 300)
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-open')
    } else {
      document.body.classList.remove('modal-open')
    }
    return () => document.body.classList.remove('modal-open')
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] modal-overlay flex items-center justify-center p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
    >
      <div
        className="modal-box relative rounded-xl shadow-2xl border border-primary/20 bg-background-dark glass-panel flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col justify-center p-5 sm:p-6 md:p-8 relative text-center md:text-left">
          <button
            type="button"
            className="absolute top-6 right-6 text-slate-400 hover:text-primary transition-colors"
            onClick={handleClose}
            aria-label="Close"
          >
            <span className="material-symbols-outlined">close</span>
          </button>

          {view === 'form' ? (
            <>
              <div className="mb-8">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                  <div className="h-1 w-12 bg-primary rounded-full" />
                  <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase neon-text">
                    IronPulse Fitness
                  </span>
                </div>
                <h1 id="lead-modal-title" className="text-3xl md:text-4xl font-black leading-tight text-white mb-4 tracking-tight">
                  UNLEASH YOUR <span className="text-primary italic">POTENTIAL.</span> GET YOUR FREE PASS.
                </h1>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  Join the most elite fitness community in <span className="text-white font-semibold">Howrah</span>.
                  Claim your 3-day free trial +{' '}
                  <span className="text-primary font-bold underline decoration-primary/30">20% discount</span> on
                  joining.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                    Full Name
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-slate-500 text-xl">person</span>
                    <input
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                      placeholder="Enter your name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                    Phone Number
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-slate-500 text-xl">call</span>
                    <input
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-4 pl-12 pr-4 text-white placeholder:text-slate-600 focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                      placeholder="+91 00000-00000"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
                    Fitness Goal
                  </label>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-slate-500 text-xl">target</span>
                    <select
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-4 pl-12 pr-10 text-white appearance-none focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none cursor-pointer"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      required
                    >
                      <option value="" className="bg-background-dark">
                        Select your goal
                      </option>
                      {FITNESS_GOALS.map((g) => (
                        <option key={g.value} value={g.value} className="bg-background-dark">
                          {g.label}
                        </option>
                      ))}
                    </select>
                    <span className="material-symbols-outlined absolute right-4 text-slate-500 pointer-events-none">
                      expand_more
                    </span>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-accent-red text-white font-black py-5 rounded-lg transition-all duration-300 transform hover:scale-[1.02] neon-glow-strong flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                  >
                    Claim My Free Pass
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </form>

              <div className="mt-6 flex items-center justify-center gap-6 opacity-60">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-primary">verified</span>
                  <span className="text-[10px] uppercase font-bold tracking-tighter">Verified Facility</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-primary">schedule</span>
                  <span className="text-[10px] uppercase font-bold tracking-tighter">24/7 Access</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mb-8">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                  <div className="h-1 w-12 bg-primary rounded-full" />
                  <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase neon-text">
                    Registration Success
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black leading-tight text-white mb-4 tracking-tight">
                  AWESOME! <span className="text-primary italic">YOU'RE</span> ALL SET.
                </h1>
                <p className="text-slate-200 text-lg font-medium mb-2">
                  Thank you for choosing IronPulse.{' '}
                  <span className="text-primary">Apnar fitness journey ekhon theke suru!</span>
                </p>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  Check your phone! We've sent your <span className="text-white font-semibold">3-Day Free Pass</span>{' '}
                  via SMS & WhatsApp. Our team will contact you within 24 hours to schedule your first session.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary hover:bg-accent-red text-white font-black py-5 rounded-lg transition-all duration-300 transform hover:scale-[1.02] neon-glow-strong flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                >
                  <span className="material-symbols-outlined">directions_run</span>
                  Get Directions
                </a>
                <div className="pt-2 text-center">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider group"
                  >
                    Follow us on Instagram
                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                      trending_flat
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-center md:justify-start gap-6 opacity-60">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-primary">verified</span>
                  <span className="text-[10px] uppercase font-bold tracking-tighter">Verified Facility</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-primary">forum</span>
                  <span className="text-[10px] uppercase font-bold tracking-tighter">Support 24/7</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

