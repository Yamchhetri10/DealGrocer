import React, { useEffect, useState } from 'react'
import { IoIosHeart } from "react-icons/io";
import { GiShoppingBag } from "react-icons/gi";
import { IoIosSearch } from "react-icons/io";
import { TbMenu2, TbMenu3 } from "react-icons/tb";

const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);
  const[isScrolled, setIsScrolled] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  }
  useEffect(() => {
    const handleScroll=()=>{

      setIsScrolled(window.scrollY >10)
    }

     window.addEventListener('scroll',handleScroll);
     return()=> window.removeEventListener('scroll',handleScroll)
  }, []);

  
  return (
    <header className={`bg-white fixed top-0 left-0 right-0 z-50 shadow-lg  ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.08)]' : ''}`}>
      <nav className='max-w-[1400px]mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center  bg-white-300'>
        {/* Logo */}

        <a href="/" className='text-3xl font-bold'>
          <span className='text-green-300'>Deal</span>
          <span className='text-Dark-grey-500'>Grocer</span>
        </a>
        {   /* Desktop menu */}
        <ul className='md:flex items-center gap-x-15 hidden'>
          <li><a href="/" className='font-semi-bold tracking-wide text-zinc-800 hover:text-orange-500'>Home</a></li>
          <li><a href="/about" className='font-semi-bold  tracking-wide text-zinc-800 hover:text-orange-500' >About us</a></li>
          <li><a href="/contact" className='font-semi-bold tracking-widetext-zinc-800 hover:text-orange-500'>Process</a></li>
          <li><a href="/services" className='font-semi-bold  tracking-widetext-zinc-800 hover:text-orange-500'>Contact us</a></li>

        </ul>

        { /* nav action */}
        <div className='flex items-center gap-x-5'>
          { /* input Field */}
          <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden'>
            <input text="text" name="text" placeholder='search...' autocomplete='off'
              className='flex-1 h-[5vh]px-3 focus:outline-none' />
            <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex jusify-center items-center rounded-full text-xl'>
              <IoIosSearch />
            </button>
          </div>
          <a href="#" className='text-zinc-800 text-2xl'>
            <IoIosHeart />
          </a>

          <a href="#" className='text-zinc-800 text-2xl '>
            <GiShoppingBag />
          </a>
          {/*hamburger menu */}
          <a href="#" className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
            {showMenu ? <TbMenu3 /> : <TbMenu2 />}
          </a>
        </div>
        { /* Mobile menu */}
        <ul className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl shadow-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' : ""}`}>
          <li><a href="/" className='font-semi-bold tracking-wide text-zinc-800 hover:text-orange-500'>Home</a></li>
          <li><a href="/about" className='font-semi-bold  tracking-wide text-zinc-800 hover:text-orange-500' >About us</a></li>
          <li><a href="/contact" className='font-semi-bold tracking-widetext-zinc-800 hover:text-orange-500'>Process</a></li>
          <li><a href="/services" className='font-semi-bold  tracking-widetext-zinc-800 hover:text-orange-500'>Contact us</a></li>

          <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
            <input text="text" name="text" placeholder='search...' autocomplete='off'
              className='flex-1 h-[5vh]px-3 focus:outline-none' />
            <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex jusify-center items-center rounded-full text-xl'>
              <IoIosSearch />
            </button>
          </li>
        </ul>
      </nav>


    </header>
  )
}

export default Navbar
