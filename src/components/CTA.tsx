import { Container } from './Container'

type CTAProps = {
  onOpenLeadModal: () => void
}

export function CTA({ onOpenLeadModal }: CTAProps) {
  return (
    <section className="section-spacing relative bg-primary overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')" }}
      />
      <Container className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="text-center lg:text-left flex-1">
          <div className="inline-block bg-black text-white font-black text-xs px-4 py-1.5 rounded-full mb-6 uppercase tracking-[0.2em]">
            Limited Slots Only
          </div>
          <h2 className="text-white text-5xl md:text-7xl font-black uppercase italic leading-none mb-6">
            Claim Your <br />
            Founder Membership
          </h2>
          <p className="text-white/90 text-2xl font-bold italic uppercase tracking-tighter">
            Flat 20% OFF + 3 Days FREE Training
          </p>
        </div>
        <div className="flex flex-col items-center gap-8">
          <div className="flex gap-4">
            <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl w-24 text-center border border-white/20">
              <span className="block text-4xl font-black text-white leading-none">02</span>
              <span className="text-[10px] text-white/70 uppercase font-bold tracking-widest mt-2 block">Days</span>
            </div>
            <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl w-24 text-center border border-white/20">
              <span className="block text-4xl font-black text-white leading-none">14</span>
              <span className="text-[10px] text-white/70 uppercase font-bold tracking-widest mt-2 block">Hrs</span>
            </div>
            <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl w-24 text-center border border-white/20">
              <span className="block text-4xl font-black text-white leading-none">45</span>
              <span className="text-[10px] text-white/70 uppercase font-bold tracking-widest mt-2 block">Min</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLeadModal}
            className="h-16 px-16 rounded-full bg-white text-primary text-xl font-black transition-all transform hover:scale-105 hover:shadow-2xl shadow-black/20 flex items-center justify-center uppercase tracking-widest"
          >
            Lock In Discount
          </button>
        </div>
      </Container>
    </section>
  )
}
