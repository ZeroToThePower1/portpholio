import React from 'react'
import './Navbar.css'

const Navbar = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className='size'>
      <nav className='center'>
        <ul className='flex'>
          <li onClick={() => scrollToSection('home')}>HOME</li>
          <li onClick={() => scrollToSection('projects')}>PROJECTS</li>
          <li onClick={() => scrollToSection('contact')}>CONTACT</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar;