import React from 'react'

function Header() {
    return (
        <header className='flex justify-between items-center h-20 w-full bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-lg px-6'>
          
          {/* Logo */}
          <div className='flex items-center gap-3'>
            <img 
              className='h-10 w-10'
              src="./src/assets/media/hackmate.png" 
              alt="Logo" 
            />
            <h1 className='text-lg font-semibold'>Ankit</h1>
          </div>

          {/* Nav */}
          <nav className='flex items-center gap-6'>
            <a href="#" className='hover:text-blue-300'>Home</a>
            <a href="#" className='hover:text-blue-300'>About Us</a>
            <a href="#" className='hover:text-blue-300'>Contact</a>
            <a href="#" className='hover:text-blue-300'>Sign In</a>
          </nav>
        </header>
    )
}

export default Header