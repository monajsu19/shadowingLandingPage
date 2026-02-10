import Navbar from './Navbar'
import Hero from './Hero'
import ProblemSolution from './ProblemSolution'
import Features from './Features'
import Founder from './Founder'

function App() {
  return (
    <div className="min-h-screen bg-cornsilk font-sans text-black-forest">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <ProblemSolution />
        <Features />
        <Founder />
      </main>
    </div>
  )
}

export default App
