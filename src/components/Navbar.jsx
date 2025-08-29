'use client'
import { usePathname, useSearchParams } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'

const Header = () => {
  const [state, setState] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const mainColor = "#e60459"

  const navigation = [
    { title: "Why Choose Us", path: "#wcu" },
    { title: "Our Process", path: "#op" },
    { title: "Our Coverage", path: "#OurCoverage" },
  ]

  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    const hash = window.location.hash
    if (hash) {
      setActiveSection(hash)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [pathname, searchParams])

  const handleNavClick = (hash) => {
    setActiveSection(hash)
    setState(false)
    const element = document.querySelector(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${
      isScrolled 
        ? 'bg-gray-900 shadow-md ' 
        : 'bg-transparent shadow-md'
    }`}>
      <div className="items-center px-4 max-w-screen-xl mx-auto md:flex md:px-8">
        <div className="flex items-center justify-between py-3 md:py-5 md:block">
          <a href="/" className="flex items-center gap-2">
            <span className={`text-xl font-bold birthstone transition-colors duration-500 ${
              isScrolled ? 'text-[#e60459]' : 'text-white'
            }`}>
              FlameQuencher
            </span>
          </a>
          <div className="md:hidden">
            <button 
              className={`outline-none p-2 rounded-md focus:border-gray-400 focus:border transition-colors duration-500 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
              onClick={() => setState(!state)}
            >
              {state ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill={mainColor}>
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Desktop + Mobile Menu */}
        <div
          className={`flex-1 justify-self-center md:block md:pb-0 md:mt-0 transition-all duration-500 ease-in-out
          ${state ? 'block bg-white rounded-lg shadow-md absolute top-[70px] left-4 right-4 p-6 md:static md:bg-transparent md:shadow-none md:p-0' : 'hidden md:block'}`}
        >
          <ul className="justify-center items-center space-y-6 md:space-y-0 md:flex md:space-x-6">
            {navigation.map((item, idx) => (
              <li key={idx}>
                <a 
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.path)
                  }}
                  className={`transition-colors duration-500 ${
                    isScrolled 
                      ? activeSection === item.path 
                        ? `text-[${mainColor}] font-bold` 
                        : 'text-gray-200 hover:text-[#e60459]'
                      : activeSection === item.path 
                        ? `text-[${mainColor}] font-bold` 
                        : 'text-gray-200 hover:text-[#e60459] md:text-white'
                  }`}
                  style={activeSection === item.path ? { color: mainColor, fontWeight: 'bold' } : {}}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:inline-block">
          <a 
            href="#form" 
            className={`py-3 px-5 rounded-md birthstone shadow-lg font-medium transition-all duration-300 hover:scale-105 text-white`}
            style={{ backgroundColor: mainColor }}
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#form')
            }}
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  )
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="h-16 bg-transparent"></div>}>
      <Header/>
    </Suspense>
  )
}
