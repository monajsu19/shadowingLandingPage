import Navbar from './Navbar'
import Hero from './Hero'
import ProblemSolution from './ProblemSolution'
import Features from './Features'

function App() {
  return (
    <div className="min-h-screen bg-cornsilk font-sans text-black-forest">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <ProblemSolution />
        <Features />
      </main>
    </div>
  )
}

export default App
