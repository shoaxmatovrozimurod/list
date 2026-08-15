import React from 'react'
import "./Header.css"

const Header = () => {
  return (
    <header className='header'>
        <div className="container">
            <div className="header-container">
                <h1 className='logo'>LOGO</h1>
                <ul className='header-list'>
                    <li className='header-item'><a href="#">O'zbekiston</a></li>
                    <li className='header-item'><a href="#">Qozog'iston</a></li>
                    <li className='header-item'><a href="#">Turkmanisto</a></li>
                    <li className='header-item'><a href="#">Tojigiston</a></li>
                    <li className='header-item'><a href="#">Qirg'ig'iston</a></li>
                    <li className='header-item'><a href="#">Afvg'aniston</a></li>

                </ul>
            </div>
        </div>

    </header>
  )
}

export default Header