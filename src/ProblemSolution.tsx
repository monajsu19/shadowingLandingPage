function ProblemSolution() {
  return (
    <section className="bg-cornsilk py-14 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-black-forest leading-tight">
          Practicing alone can feel pointless...
        </h2>

        <p className="mt-4 text-2xl md:text-3xl font-semibold text-copper">
          But it doesn't have to be.
        </p>

        <p className="mt-6 text-lg text-olive-leaf max-w-2xl mx-auto">
          shadowingWebApp lets you learn alongside any YouTube video — record
          yourself, compare side by side, and actually see your progress over
          time.
        </p>

        {/* Decorative arrow pointing down to features */}
        <div className="mt-12 flex justify-center">
          <svg
            width="40"
            height="60"
            viewBox="0 0 40 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-light-caramel"
          >
            <path
              d="M20 0 L20 50 M6 40 L20 54 L34 40"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}

export default ProblemSolution
