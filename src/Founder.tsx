function Founder() {
  return (
    <section className="bg-cornsilk py-14 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        {/* Avatar placeholder */}
        <div className="mx-auto w-24 h-24 rounded-full bg-light-caramel/30 border-2 border-light-caramel/50 flex items-center justify-center mb-6">
          <span className="text-3xl font-bold text-copper">R</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-black-forest mb-8">
          Hey, it's Ralph!
        </h2>

        <div className="space-y-5 text-left md:text-center">
          <p className="text-lg text-black-forest leading-relaxed">
            I built shadowingWebApp because I was tired of the same frustrating
            cycle: find a great YouTube tutorial, try to follow along, rewind 50
            times, and still have no idea if I was actually getting it right. Whether
            it was a dance routine or a language exercise, practicing alone always
            felt like shouting into the void.
          </p>

          <p className="text-lg text-black-forest leading-relaxed">
            I wanted a tool that would let me record myself alongside the original
            and actually see the difference — not just hope I was improving. Something
            simple, focused, and built for the way people really learn: by doing,
            reviewing, and repeating.
          </p>

          <p className="text-lg text-black-forest leading-relaxed">
            shadowingWebApp is for anyone who learns by imitation — dancers,
            language learners, musicians, fitness enthusiasts, or anyone who just
            wants a better way to practice with video. I'm building this because I
            needed it myself, and I think you might too.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Founder
