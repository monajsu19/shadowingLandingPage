import Navbar from './Navbar'
import Hero from './Hero'
import ProblemSolution from './ProblemSolution'
import Features from './Features'
import Founder from './Founder'
import FAQs from './FAQs'
import Footer from './Footer'

function App() {
  return (
    <div className="min-h-screen bg-cornsilk font-sans text-black-forest overflow-x-hidden">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <ProblemSolution />
        <Features />
        <Founder />
        <FAQs />
      </main>
      <Footer />
    </div>
  )
}

export default App
