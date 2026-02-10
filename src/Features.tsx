const features = [
  {
    title: 'Paste any YouTube link',
    description:
      'Find a tutorial, performance, or lesson you want to learn from — paste the link and shadowingWebApp loads it instantly. Dance routines, language lessons, fitness workouts, music covers — anything goes.',
    placeholder: 'YouTube Link Input',
  },
  {
    title: 'Select a 1-minute segment',
    description:
      'Pick the exact part you want to practice. Trim it down to a focused 1-minute clip so you can repeat and master one section at a time without scrubbing back and forth.',
    placeholder: 'Segment Selector',
  },
  {
    title: 'Record yourself shadowing',
    description:
      'Hit record and follow along in real time. shadowingWebApp captures your attempt so you can review it later — no guesswork, no wondering if you got it right.',
    placeholder: 'Recording Interface',
  },
  {
    title: 'Side-by-side comparison',
    description:
      'Watch your recording next to the original, synced frame by frame. Spot the differences, see your progress, and know exactly what to improve on your next attempt.',
    placeholder: 'Comparison View',
  },
]

function Features() {
  return (
    <section id="features" className="bg-cornsilk py-14 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">
        {features.map((feature, index) => {
          const isReversed = index % 2 !== 0

          return (
            <div
              key={feature.title}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                isReversed ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Text */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-black-forest">
                  {feature.title}
                </h3>
                <p className="mt-4 text-lg text-olive-leaf leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Placeholder Visual */}
              <div className="flex-1 w-full">
                <div className="w-full aspect-video rounded-2xl bg-light-caramel/20 border-2 border-light-caramel/40 flex items-center justify-center">
                  <span className="text-light-caramel font-semibold text-lg">
                    {feature.placeholder}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Features
