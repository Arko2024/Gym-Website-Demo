import { Container } from './Container'

type FacilitiesProps = {
  onOpenLeadModal: () => void
}

const FACILITY_CARDS = [
  {
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCrMT1rt5CY5sUtUbydOSd_cFldpsGoZ2pBwZdXOFqtKxeLuaXLvE6_K4oA7nNHe1y6OcI18-3hGFqbGmMshaj64aEhVcFwff6IuXy0SseGx1AqYzC6waSJ2KCtNqBKmcMZj46RAS7T85tBx8akQlp4EagRzjZsZYUkY2zYC7wo9b_mSnR3OnVj7gjygXUnEk7X0wCs-tEuZsqEHFA_bYElsNYf85Absy6LzEcm1tLlv7fqmnmGNA29Zo9WyYmvMWc1n3aExD-TPVU',
    title: 'Cardio Theater',
    description: 'Modern treadmills, rowers, and ellipticals with integrated entertainment.',
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDyFQnQ43AyVc3DiS7oDsogm6uvHQgF-JEhgzJmVu8cAIohn5h-81GXgPdsmFL7Z4rYIMKcbUUnYfZ96qLMth-WvUEqmhh18ACnNDSrLanhEAKXIKY4x3Ojfv2jQmebRpSHKZOrEkwJZxhy73Qq8lzO5K57sEB9Y7tGHo0tp1cTZ_NCicjYJOm3Vkg-x9vwXxhbWwuERnJ5Ug5RfRstcbSXLs0OT-99G0GGnG0lubYK5j2o-ZjApY342-eBCCMtGnRYlY55Y-PBEFw',
    title: 'Power & Iron Zone',
    description: 'Hammer Strength plate-loaded machines and a dedicated Olympic lifting area.',
    span: 2,
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCeitMBPXO4-hHDH5yLAPOysUal2Cf_F1_kDntYivoK4Nw5MjciECnq1VvozjdIQoL_2Ll6tfEHOh-SlJwkJ58v5CKMQldi_hhuXU9us6LCq55ThBXTCLyyQiIc71pahn_XKQDZUUZUSsd_1LJO9WP5DPsti5iasL8g4jKHZRWU_L_JYrpUqnPFViuL_wg4eJ8cia8j8FOjKbICYL7zc94nv8cMcPtA-RxhuRNJ1CJUhkEZOsqO-aBjhI3hwGp4MxW6ATZt73A_oz0',
    title: 'Steam & Recovery',
    description: 'Detox after intense sessions with our premium steam rooms and locker facilities.',
  },
  {
    icon: 'group',
    title: 'MMA & Group Studio',
    description: 'Dedicated turf area for functional training, HIIT, and combat sports.',
    noImage: true,
  },
  {
    icon: 'nutrition',
    title: 'Pulse Fuel Bar',
    description: 'Pre-workout shots and post-workout protein shakes brewed to perfection.',
    noImage: true,
  },
]

export function Facilities({ onOpenLeadModal }: FacilitiesProps) {
  return (
    <section className="section-spacing bg-background-dark" id="facilities">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm block mb-4">
              The Infrastructure
            </span>
            <h2 className="text-white text-4xl md:text-5xl font-black leading-tight uppercase italic">
              Elite Grade Facilities
            </h2>
            <p className="text-slate-400 mt-6 text-lg">
              Designed for peak performance, our 5000 sq. ft. facility offers zones dedicated to every facet of your
              transformation.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenLeadModal}
            className="text-primary hover:text-white font-bold flex items-center gap-2 group underline underline-offset-8 w-fit"
          >
            Experience it yourself
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITY_CARDS.map((card) =>
            card.noImage ? (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-2xl h-[400px]"
              >
                <div className="absolute inset-0 bg-surface-dark border border-white/10 flex items-center justify-center text-center p-8 group-hover:border-primary/50 transition-colors">
                  <div>
                    <span className="material-symbols-outlined text-primary text-5xl mb-4">{card.icon}</span>
                    <h3 className="text-white text-2xl font-bold uppercase italic">{card.title}</h3>
                    <p className="text-slate-400 mt-4 text-sm">{card.description}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={card.title}
                className={`group relative overflow-hidden rounded-2xl h-[400px] ${card.span ? 'lg:col-span-2' : ''}`}
              >
                <img
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={card.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-white text-2xl font-bold uppercase italic mb-2">{card.title}</h3>
                  <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {card.description}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </Container>
    </section>
  )
}
