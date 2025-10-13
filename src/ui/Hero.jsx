import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Hero(){
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])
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
          <button 
            className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <nav className="px-4 py-4 space-y-3">
              <a 
                href="#specs" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Technical Specs
              </a>
              <a 
                href="#calculators" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Calculators
              </a>
              <a 
                href="#contact" 
                className="block text-gray-700 hover:text-gray-900 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </nav>
          </motion.div>
        )}
      </header>
      
      <section 
        className="relative overflow-hidden bg-white md:block"
        style={{
          backgroundImage: isDesktop ? "url('/assets/Hero/Next Hero.png')" : "none",
          backgroundSize: '30%',
          backgroundPosition: '75% center',
          backgroundRepeat: 'no-repeat'
        }}
      >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,194,199,0.08),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(0,194,199,0.05),transparent_40%)]" />
      
      {/* Desktop Layout */}
      <div className="hidden md:block max-w-6xl mx-auto px-4 py-20 relative">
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

      {/* Mobile Layout */}
      <div className="md:hidden max-w-6xl mx-auto px-4 py-12 relative">
        {/* Icon + NextULTRA Title */}
        <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-4xl font-bold tracking-tight text-gray-900 flex items-center justify-center gap-2 mb-8">
          <img 
            src="/assets/logos/NEXT Icon-Logo.png" 
            alt="NextULTRA Icon" 
            className="h-16 w-auto"
          />
          NextULTRA
        </motion.h1>

        {/* Netting Image */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2,duration:0.6}} className="flex justify-center mb-8">
          <img 
            src="/assets/Hero/Next Hero.png" 
            alt="NEXTULTRA Netting" 
            className="w-full max-w-sm h-auto rounded-lg shadow-lg"
          />
        </motion.div>

        {/* Copy Text */}
        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.6}} className="text-center text-lg text-gray-600 font-bold mb-8 px-4">
          Next-Generation HMPE for Sports.<br/>
          Built with 4-Bar Raschel technology for maximum strength,<br/>
          UV protection, and precision stability.<br/>
          Perfect for golf, baseball, and large-scale spectator installations.
        </motion.p>

        {/* Buttons */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.4,duration:0.6}} className="flex flex-col gap-3 px-4">
          <a href="#calculators" className="btn text-center">Open Calculators</a>
          <a href="#contact" className="btn text-center">Request Quote</a>
        </motion.div>
      </div>
    </section>
    </>
  )
}
