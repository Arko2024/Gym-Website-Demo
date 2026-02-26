import { Container } from './Container'

export function WhyUs() {
  return (
    <section className="section-spacing relative min-h-[900px] flex items-center overflow-hidden" id="why-us">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background-dark/90 z-10" />
        <div
          className="w-full h-full bg-cover bg-fixed bg-center opacity-30"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDyFQnQ43AyVc3DiS7oDsogm6uvHQgF-JEhgzJmVu8cAIohn5h-81GXgPdsmFL7Z4rYIMKcbUUnYfZ96qLMth-WvUEqmhh18ACnNDSrLanhEAKXIKY4x3Ojfv2jQmebRpSHKZOrEkwJZxhy73Qq8lzO5K57sEB9Y7tGHo0tp1cTZ_NCicjYJOm3Vkg-x9vwXxhbWwuERnJ5Ug5RfRstcbSXLs0OT-99G0GGnG0lubYK5j2o-ZjApY342-eBCCMtGnRYlY55Y-PBEFw')`,
          }}
        />
      </div>
      <Container className="relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                alt="Athlete training"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrCZg_mZy7rQkrCLl5CVekZp8XclKROdOJQIki_LsL784ksjdIk2nU_OmH7NLcvaS1tzzXqwY_QFJEqbMoXTS8yAgVwURvBqGZdm4FgZ3Ch0ucqcfxuZmHBrDO7WRtZHktnc_8LvACbkH1VlTikOuM8uZ1guHP-C8LhpevcSnBOjM6tQEFZwvkO0hIZJnRChxs3L0TJt_uFDVfOREYqP4Oil8PFqa9rNH-yKBgtWdtZyk3bpyMgDyRw4gZV3_xMvK_KcU-LXT_oAg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <div className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded mb-2">
                  High Performance
                </div>
                <p className="text-white font-italic text-lg italic">
                  "The only bad workout is the one that didn't happen."
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm block mb-4">Why IronPulse?</span>
            <h2 className="text-white text-4xl md:text-6xl font-black leading-none mb-8 uppercase italic">
              Not Just A Gym.
              <br />
              <span className="text-primary">A Powerhouse.</span>
            </h2>
            <p className="text-slate-300 text-xl font-light leading-relaxed mb-10 max-w-xl">
              We've eliminated the fluff. No gimmicks, just pure performance-driven infrastructure tailored for
              those who take their health seriously.
            </p>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-primary">verified</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg uppercase tracking-tight">
                    Scientifically Backed Training
                  </h4>
                  <p className="text-slate-400 text-sm">
                    Programs designed using hypertrophy and metabolic conditioning principles.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-primary">communities</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg uppercase tracking-tight">Elite Community</h4>
                  <p className="text-slate-400 text-sm">
                    Surround yourself with like-minded achievers who push you higher.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-6 rounded-2xl">
                <span className="material-symbols-outlined text-primary text-3xl mb-3">fitness_center</span>
                <h3 className="text-white text-base font-bold mb-1 uppercase italic">Imported Gear</h3>
                <p className="text-slate-400 text-xs">Premium equipment from world-leading fitness brands.</p>
              </div>
              <div className="glass-card p-6 rounded-2xl">
                <span className="material-symbols-outlined text-primary text-3xl mb-3">person</span>
                <h3 className="text-white text-base font-bold mb-1 uppercase italic">Expert Coaches</h3>
                <p className="text-slate-400 text-xs">Certified pros focused on your biomechanics and form.</p>
              </div>
              <div className="glass-card p-6 rounded-2xl">
                <span className="material-symbols-outlined text-primary text-3xl mb-3">schedule</span>
                <h3 className="text-white text-base font-bold mb-1 uppercase italic">5AM - 10PM</h3>
                <p className="text-slate-400 text-xs">Extended hours to fit your professional life.</p>
              </div>
              <div className="glass-card p-6 rounded-2xl">
                <span className="material-symbols-outlined text-primary text-3xl mb-3">location_on</span>
                <h3 className="text-white text-base font-bold mb-1 uppercase italic">Prime Hub</h3>
                <p className="text-slate-400 text-xs">Heart of Howrah, next to the Maidan Metro.</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
