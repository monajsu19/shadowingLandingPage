import { useEffect, useState } from 'react'

function Hero() {
  const [showForm, setShowForm] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    function onOpenWaitlist() {
      setShowForm(true)
    }
    window.addEventListener('open-waitlist', onOpenWaitlist)
    return () => window.removeEventListener('open-waitlist', onOpenWaitlist)
  }, [])

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    const stored = localStorage.getItem('waitlist_emails')
    const emails: string[] = stored ? JSON.parse(stored) : []
    emails.push(email)
    localStorage.setItem('waitlist_emails', JSON.stringify(emails))

    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="bg-cornsilk py-16 sm:py-24 px-4">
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
          {submitted ? (
            <p className="text-olive-leaf font-semibold text-lg">
              You're on the list!
            </p>
          ) : !showForm ? (
            <>
              <button
                onClick={() => setShowForm(true)}
                className="inline-block bg-copper text-white font-semibold px-8 py-3 rounded-full text-lg hover:bg-copper/90 transition-colors cursor-pointer"
              >
                Join Waitlist
              </button>
              <a
                href="#waitlist"
                className="text-olive-leaf hover:text-copper text-sm font-medium underline underline-offset-4 transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  setShowForm(true)
                }}
              >
                Become an early supporter
              </a>
            </>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center gap-3 w-full max-w-md"
            >
              <div className="flex flex-col sm:flex-row w-full gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="you@example.com"
                  className="flex-1 min-w-0 px-4 py-3 rounded-full border border-black-forest/20 bg-white text-black-forest placeholder:text-olive-leaf/50 focus:outline-none focus:border-copper"
                />
                <button
                  type="submit"
                  className="bg-copper text-white font-semibold px-6 py-3 rounded-full hover:bg-copper/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Submit
                </button>
              </div>
              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero
