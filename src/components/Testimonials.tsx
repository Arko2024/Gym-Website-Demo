import { Container } from './Container'

const TESTIMONIALS = [
  {
    quote:
      '"I\'ve trained at multiple gyms in Kolkata, but the intensity and equipment quality at IronPulse are unmatched. My deadlift form has improved drastically thanks to the trainers."',
    name: 'Amitava Das',
    role: 'Powerlifter | 2 Years Member',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCNTMc3R0mnPuHyUwbyDa9S_MhT_UwYPQXMQsNxJTz4f2G8nPGRLz51rncte4lV9EuNt9xuaYb3f638niU-peDRVkwRGy0lNYroaRqiKWR3LwMr1LP88EqOYK0mLcSz3KEcdMS3YI92NYooT6oh7D_nkSGR-NVEjo50AQObSQMP1E34qTr2k1Mfh6rlXM7eoXEUTZw7sKWiy-TzCebv-puRnuWCyY8QJCiRmLGsKC9HJkrPh-6FNixJ-ZkFocwX0i2BZVdpt7gjYwQ',
    featured: true,
    border: true,
  },
  {
    quote: '"Cleanest gym in Howrah. The steam room is a lifesaver after leg days."',
    name: 'Rohan Roy',
    role: 'Student',
    initials: 'RR',
    featured: false,
  },
  {
    quote:
      '"The environment is so focused. You don\'t see people on their phones; you see people grinding. It motivated me to lose 12kg in just 4 months."',
    name: 'Sneha Kapoor',
    role: 'Marketing Lead | 6 Months Member',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuzG79bH9wHiVgZKxlcXHeRsVc8T96s0WTVc6aUPZo4TRsOs2pTB_yoGJ0sk1Y7Xmg64_K8zuXP3GbNLiIu41pXIqbFV_w_fYFjMalyZOA9I7Et3nGGUyoP7HPmkJn0JphxvwGP37l1c_um8MCc2i3IBISLUqNf8jVpbQWmxeuL6AN7mbRXaaWYLfkDbaB7r3_zfcfx3S-pcpqceNcWL818772XyFdZEldhOuMncWNHKc9A4qCTDyeWsqXfq1HMIWojmaHQxBnGXs',
    featured: true,
    highlight: true,
    border: true,
  },
  {
    quote:
      '"Best personal training experience. They don\'t just give you a workout plan; they explain the science behind every rep. Highly professional!"',
    name: 'Vikram P.',
    role: 'Business Owner',
    initials: 'VP',
    featured: true,
    border: true,
    primaryAvatar: true,
  },
]

function StarRating() {
  return (
    <div className="flex gap-1 text-primary mb-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="material-symbols-outlined">
          star
        </span>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="section-spacing bg-background-dark">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl md:text-5xl font-black uppercase italic">Pulse Of Our Members</h2>
          <p className="text-slate-400 mt-4 text-lg">Real stories from the iron floor.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          <div className="space-y-8">
            <div
              className={`glass-card p-8 rounded-2xl ${TESTIMONIALS[0].border ? 'border-l-4 border-primary' : ''}`}
            >
              <StarRating />
              <p className="text-slate-300 text-lg italic mb-8">{TESTIMONIALS[0].quote}</p>
              <div className="flex items-center gap-4">
                <img
                  alt={TESTIMONIALS[0].name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                  src={TESTIMONIALS[0].avatar}
                />
                <div>
                  <p className="text-white font-black uppercase italic">{TESTIMONIALS[0].name}</p>
                  <p className="text-slate-500 text-xs">{TESTIMONIALS[0].role}</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-8 rounded-2xl">
              <StarRating />
              <p className="text-slate-300 italic mb-6">{TESTIMONIALS[1].quote}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center font-bold text-white">
                  {TESTIMONIALS[1].initials}
                </div>
                <div>
                  <p className="text-white font-bold">{TESTIMONIALS[1].name}</p>
                  <p className="text-slate-500 text-xs">{TESTIMONIALS[1].role}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8 lg:mt-12">
            <div
              className={`glass-card p-8 rounded-2xl border-l-4 border-primary ${TESTIMONIALS[2].highlight ? 'bg-primary/5' : ''}`}
            >
              <StarRating />
              <p className="text-white text-xl font-medium italic mb-8 leading-relaxed">{TESTIMONIALS[2].quote}</p>
              <div className="flex items-center gap-4">
                <img
                  alt={TESTIMONIALS[2].name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-primary"
                  src={TESTIMONIALS[2].avatar}
                />
                <div>
                  <p className="text-white font-black uppercase italic">{TESTIMONIALS[2].name}</p>
                  <p className="text-slate-500 text-xs">{TESTIMONIALS[2].role}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="glass-card p-8 rounded-2xl border-l-4 border-primary">
              <StarRating />
              <p className="text-slate-300 text-lg italic mb-8">{TESTIMONIALS[3].quote}</p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary flex items-center justify-center rounded-full text-white font-black text-xl">
                  {TESTIMONIALS[3].initials}
                </div>
                <div>
                  <p className="text-white font-black uppercase italic">{TESTIMONIALS[3].name}</p>
                  <p className="text-slate-500 text-xs">{TESTIMONIALS[3].role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
