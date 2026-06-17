import React, { useState } from 'react'
import { CiClock1, CiLocationOn } from 'react-icons/ci'
import { FaWhatsapp } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { productService } from '../../services/api'; 
import '../contact/contact.css'

const Contact = () => {
  
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    type: 'Əlaqə Səhifəsi', 
    message: ''
  });

  
  const [infoStatus, setInfoStatus] = useState('');

  
  const handleInputChange = (e) => {
    setContactData({
      ...contactData, 
      [e.target.name]: e.target.value 
    });
  };

  
  const handleFormSubmit = async (e) => {
    e.preventDefault(); 
    try {
      
      const response = await productService.sendSuggestion(contactData);
      
      if (response.data.status === 'success') {
        setInfoStatus(response.data.message); 
        setContactData({ name: '', email: '', type: 'Əlaqə Səhifəsi', message: '' }); 
      } else {
        setInfoStatus(response.data.message); 
      }
    } catch (error) {
      console.error(error);
      setInfoStatus("Məlumat göndərilərkən xəta baş verdi.");
    }
  };

  return (
    <>
      <section>
        <div className='contact-container' data-aos="fade-up">
          <div className='contact-cont'>
            <div className='message'>
              <h5>Hörmətli müştəri, məhsullarımızın onlayn sifarişi mümkündür.
                Bunun üçün məhsulun aşağı hissəsində qeyd olunan "Məhsulun kodu"nu
                və istədiyiniz miqdarı daxil etməyiniz kifayətdir. Əməkdaşlarımız
                qısa zamanda sizinlə əlaqə saxlayaraq sifarişi dəqiqləşdirəcək və
                ətraflı məlumat verəcəklər. Anlayışınız üçün təşəkkür edirik!
              </h5>
              <h3>Pistachio</h3>
            </div>
            <div className='footer-box contact-box'>
              <h3>Əlaqə</h3>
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

    
          <div className='form_container form-contact'>
            <form onSubmit={handleFormSubmit}>
              <div>
                <div>
                  <label>Adınız</label>
                  <input 
                    type="text" 
                    name='name' 
                    placeholder='Adınız...' 
                    value={contactData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label>Email ünvanınız</label>
                  <input 
                    type="email" 
                    name='email' 
                    placeholder='Email...' 
                    value={contactData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div>
                <h5>Mesajınız</h5>
                <textarea 
                  name="message" 
                  placeholder='Mesajınızı yazın...'
                  value={contactData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <button type="submit">Göndər</button>
            </form>

            
            {infoStatus && <p style={{ marginTop: '15px', color: '#1b3b1b', fontWeight: 'bold', fontSize: '14px' }}>{infoStatus}</p>}
          </div>

        </div>
      </section>
    </>
  )
}

export default Contact