import React from 'react'
import Image from 'next/image'
import ThemeToggler from '../ThemeToggler'
function Header() {
  return (
    <header className='w-full bg-sidebar border-b border-border flex items-center justify-between h-14 px-4! py-2!'>
      <div className="logo">
        <Image
        src={"/logo.svg"}
        width={20}
        height={20}
        alt='Logo'
         />
      </div>
      <div className="toggle-btn">
       <ThemeToggler />
      </div>
    </header>
  )
}

export default Header
