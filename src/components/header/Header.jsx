import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import '../header/header.css';
import { RxHamburgerMenu } from 'react-icons/rx';
import { IoMdClose } from 'react-icons/io';


const Header = ({ data }) => {
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isMenuOpen) setIsCatalogOpen(false); 
  };

  const toggleCatalog = (e) => {
    e.preventDefault(); 
    setIsCatalogOpen(!isCatalogOpen);
  };

  const closeAll = () => {
    setIsMenuOpen(false);
    setIsCatalogOpen(false);
  };

  return (
    <>
      <section className='header-section'>
        <div className='header_container'>

          <div className='header-cont header-top' >



            <h1><Link to='/' onClick={closeAll}>Pistachio</Link></h1>

            
            <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <li><NavLink to="/" onClick={closeAll}>Əsas</NavLink></li>
              <li><NavLink to="/about" onClick={closeAll}>Haqqımızda</NavLink></li>
              <li><NavLink to="/products" onClick={closeAll}>Məhsullar</NavLink></li>
              <li><NavLink to="/contact" onClick={closeAll}>Əlaqə</NavLink></li>

              
              <li className="mobile-catalog-item">
                <a href="#" onClick={toggleCatalog} className={isCatalogOpen ? 'active' : ''}>
                  Kataloq {isCatalogOpen ? '▲' : '▼'}
                </a>
              </li>
            </ul>

            <div className='hamburger-menu' onClick={toggleMenu}>
              {isMenuOpen ? <IoMdClose /> : <RxHamburgerMenu />}
            </div> 
          </div>

         
          <div className={`header-cont header-bottom ${isCatalogOpen ? 'show' : ''}`} >
            <ul>
              {
                [...new Set(data?.map(item => (item.category)))].map(item => {
                  return (
                    <div key={item}>
                      <li>
                        <NavLink to={`/category/${item}`} onClick={closeAll}>
                          {item}
                        </NavLink>
                      </li>
                    </div>
                  )
                })
              }
            </ul>
          </div>

        </div>
      </section>
    </>
  )
}

export default Header