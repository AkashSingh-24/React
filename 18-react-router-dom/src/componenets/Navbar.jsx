import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
    <h3>Akash</h3>
    <div>
     <Link to='/'>Home</Link>
     <Link to='/about'>About</Link>
     <Link to= '/contct'>Contact</Link>
    </div>
  </div>
  )
}

export default Navbar