import React from 'react'
import '../footer/footer.css';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { CiClock1, CiFacebook, CiLocationOn } from 'react-icons/ci';
import { HashLink } from 'react-router-hash-link';
import { MdOutlineEmail } from 'react-icons/md';
import { NavLink } from 'react-router-dom';
const Footer = ({data}) => {
  return (
    <>
    <hr />
      <section className='section-footer'>
        <div className='footer_container'>

          <div className='footer-box'>
            <h3>PISTACHIO</h3>
            <span>Təbiətdən gələn ləzzət və premium keyfiyyət.
               Hər bir məhsulumuz sizin üçün xüsusi seçilir. 
               Süfrənizə rəng, enerjinizə dad qatmağa gəldik.</span>
            <div className='footer-icon'>
              <span><Link to='https://www.instagram.com/'><FaInstagram /></Link></span>
              <span><Link to='https://www.facebook.com/'><CiFacebook /></Link></span>
              <span><Link to='https://www.tiktok.com/login'><FaTiktok /></Link></span>
            </div>
          </div>
          <div className='footer-box'>
            <h3>MENYU</h3>
            <span><HashLink to='/about'>Haqqimizda</HashLink></span>
            <span><HashLink to='/#choice_section'>Seçilmiş məhsullar</HashLink></span>
            <span><HashLink to='/#suggestion_section'>Təklif və İradlarınız</HashLink></span>
          </div>
          <div className='footer-box'>
            <h3>KATALOQ</h3>
            <ul>
              {
                [...new Set(data?.map(item => (item.category)))].map(item => {
                  return (
                    <div key={item}>
                      <li>
                        <span><NavLink to={`/category/${item}`}>
                          {item}
                        </NavLink></span>
                      </li>
                    </div>
                  )
                })
              }
            </ul>
            
          </div>
          <div className='footer-box'>
            <h3>ƏLAQƏ</h3>
            <div className='footer-icon'>
              <Link to='https://www.whatsapp.com/'><FaWhatsapp /></Link>
              <span>+994 (55) 123-4567</span>
            </div>
            <div className='footer-icon'>
              <Link><MdOutlineEmail /></Link>
              <span>info@pistachio.az</span>
            </div>
            <div className='footer-icon'>
              <CiLocationOn />
              <span>Online</span>
            </div>
            <div className='footer-icon'>
              <CiClock1 />
              <span>Hər gün: 09:00 - 21:00</span>
            </div>
          </div>
          
        </div>
       <  hr/>
       <h5>designed and developed by me 2026</h5>
      </section>
      
    </>
  )
}

export default Footer