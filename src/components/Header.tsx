import React from 'react'

const Header = () => {
  return (
    <header 
    className='bg-[url(/bg.jpg)] bg-cover bg-right max-w-full h-[80vh] flex justify-center items-center bg-no-repeat'

    >
        <h1
        className='text-4xl md:text-6xl lg:text-8xl font-bold'
        >Burguer Royal</h1>
    </header>
  )
}

export default Header