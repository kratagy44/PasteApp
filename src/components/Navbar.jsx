import React from 'react'
import { NavLink } from 'react-router-dom' 

const Navbar = () => {
    return (
        <div className='div-navbar'>
            <NavLink to="/" className='home-link'>
                Home
            </NavLink>
            
            <NavLink to="/pastes" className='paste-link'>
                Paste
            </NavLink>
        </div>
    ) 
}

export default Navbar
