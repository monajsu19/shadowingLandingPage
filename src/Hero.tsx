function Hero() {
  return (
    <section className="bg-cornsilk py-24 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black-forest leading-tight">
          Stop practicing alone{' '}
          <span className="text-copper">in silence</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-olive-leaf max-w-2xl mx-auto">
          Whether you're learning a dance, picking up a new language, training a
          fitness routine, or mastering an instrument — shadow real videos and
          track your progress side by side.
        </p>

        <div id="waitlist" className="mt-10 flex flex-col items-center gap-4">
          <a
            href="#waitlist"
            className="inline-block bg-copper text-white font-semibold px-8 py-3 rounded-full text-lg hover:bg-copper/90 transition-colors"
          >
            Join Waitlist
          </a>
          <a
            href="#waitlist"
            className="text-olive-leaf hover:text-copper text-sm font-medium underline underline-offset-4 transition-colors"
          >
            Become an early supporter
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
