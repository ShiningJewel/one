import Link from 'next/link'
import React from 'react'
import Container from './Container'

const Navbar = () => {
  return (
    <nav className='py-5 bg-teal-500'>
      <Container>
        <div className='flex justify-between items-center'>
      <div className=''>
        <h1 className='font-bold text-[50px] text-orange-300'>
          One
        </h1>
      </div>
      <div className=''>
        <ul className='flex space-x-15'>
          <li className='text-white'><Link href="/">Home</Link></li>
          <li className='text-white'><Link href="/">Product</Link></li>
          <li className='text-white'><Link href="/">Blog</Link></li>
          <li className='text-white'><Link href="/">Contact</Link></li>
        </ul>
      </div>
    </div>
      </Container>
    </nav>
  )
}

export default Navbar
