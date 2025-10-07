import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <>
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="https://www.badinotti.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
              <img 
                src="/assets/logos/badinotti-logo.png" 
                alt="Badinotti Logo" 
                className="h-16 w-auto"
              />
            </a>
          </div>
          
          {/* Navigation Menu */}
          <nav className="hidden md:flex space-x-8">
            <a href="#specs" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Technical Specs
            </a>
            <a href="#calculators" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Calculators
            </a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Contact
            </a>
          </nav>
          
          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-700 hover:text-gray-900">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>
      
      <section className="relative overflow-hidden bg-white" style={{
        backgroundImage: "url('/assets/Hero/Next Hero.png')",
        backgroundSize: '30%',
        backgroundPosition: '75% center',
        backgroundRepeat: 'no-repeat'
      }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,194,199,0.08),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(0,194,199,0.05),transparent_40%)]" />
            <div className="max-w-6xl mx-auto px-4 py-20 relative">
                  <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 flex items-center gap-1">
                    <img 
                      src="/assets/logos/NEXT Icon-Logo.png" 
                      alt="NextULTRA Icon" 
                      className="h-18 md:h-24 w-auto"
                    />
                    NextULTRA
                  </motion.h1>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1,duration:0.6}} className="mt-4 text-lg text-gray-600 max-w-2xl font-bold">
              Next-Generation HMPE for Sports.<br/>
              Built with 4-Bar Raschel technology for maximum strength,<br/>
              UV protection, and precision stability.<br/>
              Perfect for golf, baseball, and large-scale spectator installations.
            </motion.p>
        <div className="mt-8 flex gap-3">
          <a href="#calculators" className="btn">Open Calculators</a>
          <a href="#contact" className="btn">Request Quote</a>
        </div>
      </div>
    </section>
    </>
  )
}
