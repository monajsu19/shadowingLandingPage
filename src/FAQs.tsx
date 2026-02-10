import { useState } from 'react'

const faqs = [
  {
    question: 'What is shadowingWebApp?',
    answer:
      'shadowingWebApp is a practice tool that lets you learn from any YouTube video by recording yourself alongside the original. You pick a short clip, shadow it, and then watch your attempt side by side with the source to spot differences and track your progress.',
  },
  {
    question: 'Who is this for?',
    answer:
      'Anyone who learns by imitation! Dancers following choreography tutorials, language learners practicing pronunciation, musicians learning covers, fitness enthusiasts copying workouts — if you learn by watching and repeating, this is for you.',
  },
  {
    question: 'How does the recording work?',
    answer:
      'Once you\'ve selected a 1-minute segment from a YouTube video, you hit record and follow along in real time. Your webcam captures your attempt, and when you\'re done, both videos are synced up so you can compare them frame by frame.',
  },
  {
    question: 'What kinds of YouTube videos work best?',
    answer:
      'Any video where someone is demonstrating a skill you want to learn. Dance tutorials, language pronunciation guides, fitness routines, musical performances, cooking techniques — if you can watch it and try it yourself, it works with shadowingWebApp.',
  },
  {
    question: 'Is it free?',
    answer:
      'We\'re still finalizing pricing, but there will be a generous free tier so you can try it out. Join the waitlist to be the first to know about pricing and get early access perks.',
  },
  {
    question: 'When does it launch?',
    answer:
      'We\'re building fast and aiming for launch soon. Join the waitlist to get notified the moment it\'s ready — early supporters will get priority access and may help shape the final product.',
  },
]

function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faqs" className="bg-cornsilk py-14 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-black-forest text-center mb-12">
          FAQs
        </h2>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <div
                key={index}
                className="border border-light-caramel/40 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 min-h-[44px] text-left cursor-pointer bg-cornsilk hover:bg-light-caramel/10 transition-colors"
                >
                  <span className="text-lg font-semibold text-black-forest pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-copper shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 sm:px-6 pb-4 sm:pb-5 text-olive-leaf leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQs
