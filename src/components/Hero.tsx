import { scrollToSection } from '../utils/scroll'

type HeroProps = {
  onOpenLeadModal: () => void
}

const HEADER_OFFSET = 80

export function Hero({ onOpenLeadModal }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-background-dark/80 z-10" />
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAtP757RUi5cTfmM4OPlH257O82lXyNd2j1cy1nZnedWMkVdr3VuNRVaAlfhDEZHjGQwXNRiaVh0IwMS2KNXj_g0ixTYIRJYIuI_k2P7G7DqrlimtwQTpj6DQbP2W5k3wSZG08Ik3IF45r4JKLyYZE5u_cV-xmuESUdrqLYovomJsoM51gN46dOsKD2gTZ6aDSvvjepU50ayl-uhTkSi0lqpA8a2RB7jRYzusg4c3dC81gOdl9i_6WnLRsNKeyroM_HWiJqWGhOgKw')`,
          }}
        />
      </div>
      <div className="relative z-10 max-w-[1280px] w-full mx-auto text-center lg:text-left grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 w-fit mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-bold uppercase tracking-wider">
              Howrah's Elite Strength Lab
            </span>
          </div>
          <h1 className="text-white text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase italic">
            Forge Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-500 to-orange-500">
              Legend
            </span>
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl font-light max-w-xl mx-auto lg:mx-0">
            Premium strength equipment, expert coaching, and a community that demands excellence. Stop settling.
            Start evolving.
          </p>
          <div className="flex flex-wrap gap-4 mt-4 justify-center lg:justify-start">
            <button
              type="button"
              onClick={onOpenLeadModal}
              className="h-14 px-10 rounded-xl bg-primary hover:bg-primary-dark text-white text-lg font-bold transition-all transform hover:scale-105 shadow-xl shadow-primary/40 flex items-center gap-3"
            >
              <span>Claim 3-Day Pass</span>
              <span className="material-symbols-outlined">bolt</span>
            </button>
            <a
              href="#facilities"
              className="h-14 px-10 rounded-xl border border-white/20 hover:border-primary text-white bg-white/5 hover:bg-white/10 text-lg font-bold transition-all flex items-center gap-3"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('facilities', HEADER_OFFSET)
              }}
            >
              <span>View Facility</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-6 mt-6 justify-center lg:justify-start">
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark/50 backdrop-blur-sm rounded-lg border border-white/5">
              <div className="flex text-yellow-500 text-sm">
                <span className="material-symbols-outlined filled text-[18px]">star</span>
                <span className="material-symbols-outlined filled text-[18px]">star</span>
                <span className="material-symbols-outlined filled text-[18px]">star</span>
                <span className="material-symbols-outlined filled text-[18px]">star</span>
                <span className="material-symbols-outlined filled text-[18px]">star_half</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-white font-bold text-xs">4.8/5 Rating</span>
                <span className="text-slate-400 text-[10px]">500+ Google Reviews</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark/50 backdrop-blur-sm rounded-lg border border-white/5">
              <span className="material-symbols-outlined text-primary text-xl">temp_preferences_custom</span>
              <div className="flex flex-col text-left">
                <span className="text-white font-bold text-xs">5000+</span>
                <span className="text-slate-400 text-[10px]">Transformations</span>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-surface-dark/50 backdrop-blur-sm rounded-lg border border-white/5">
              <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
              <div className="flex flex-col text-left">
                <span className="text-white font-bold text-xs">Certified</span>
                <span className="text-slate-400 text-[10px]">Expert Trainers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
