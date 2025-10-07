import Hero from './Hero'
import Specs from './Specs'
import Calculators from './Calculators'
import Contact from './Contact'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <main className="max-w-6xl mx-auto px-4 space-y-12 py-12">
        <Specs />
        <Calculators />
        <Contact />
      </main>
      <footer className="border-t border-gray-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="https://www.badinotti.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img 
                src="/assets/logos/badinotti-logo.png" 
                alt="Badinotti Logo" 
                className="h-8 w-auto"
              />
            </a>
            <span className="text-gray-600">© {new Date().getFullYear()} Next Ultra HMPE</span>
          </div>
          <div className="text-gray-500 text-sm">
            Built with React + Vite
          </div>
        </div>
      </footer>
    </div>
  )
}
