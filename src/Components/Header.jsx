import React, { useState } from 'react'
import logo2 from '../assets/logo2.png'
import { Link } from 'react-router-dom'
import { RxHamburgerMenu } from "react-icons/rx"
import { FaWindowClose } from "react-icons/fa"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="w-full bg-red-300">

      {/* Header bar */}
      <div className="p-4 flex justify-between items-center">

        {/* Logo */}
        <img className="w-28 h-6" src={logo2} alt="logo2" />

        {/* Nav Links */}
        <ul className={`flex flex-col md:flex-row md:space-x-6 text-white absolute md:static bg-red-400/25 md:bg-transparent w-full md:w-auto left-0 md:left-auto top-16 md:top-auto transition-all duration-300
          ${isOpen ? 'max-h-screen py-4' : 'max-h-0 overflow-hidden md:overflow-visible'}
        `}>

          <li>
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-center md:inline hover:text-green-300"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/About"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-center md:inline hover:text-green-300"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/Contact"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 text-center md:inline hover:text-green-300"
            >
              Contact
            </Link>
          </li>

        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaWindowClose /> : <RxHamburgerMenu />}
        </button>

      </div>
    </header>
  )
}

export default Header