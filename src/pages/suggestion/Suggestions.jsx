import React, { useState } from 'react';
import { productService } from '../../services/api';
import '../suggestion/suggestion.css';

const Suggestions = () => {
 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Təklif', 
    message: ''
  });

  const [statusMessage, setStatusMessage] = useState('');

  
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      
      const response = await productService.sendSuggestion(formData);
      
      if (response.data.status === 'success') {
        setStatusMessage(response.data.message);
      
        setFormData({ name: '', email: '', type: 'Təklif', message: '' });
      } else {
        setStatusMessage(response.data.message);
      }
    } catch (error) {
      console.error(error);
      setStatusMessage("Xəta baş verdi. Yenidən yoxlayın.");
    }
  };

  return (
    <>
      <section id='suggestion_section'>
        <div>
          <h1>Təklif və İradlarınız</h1>
          <span>Fikirləriniz bizim üçün dəyərlidir. Bizə yazın, xidmətimizi daha da təkmilləşdirək.</span>
        </div>
        <div className='form_container'>
          <form onSubmit={handleFormSubmit}>
            <div className='form-top'>
              <div className='form-input'>
                <label>Adınız</label>
                <input type="text" name='name' placeholder='Adınız...'  value={formData.name} onChange={handleInputChange} required/>
              </div>
              <div className='form-input'>
                <label>Email ünvanınız</label>
                <input type="email"  name='email'  placeholder='Email...'   value={formData.email} onChange={handleInputChange}   required/>
              </div>
            </div>
            
            <div className='radio-options'>
              <h5>Müraciətinizin növü:</h5>
              <label>
                <input  type="radio"   name='type' value="Təklif"   checked={formData.type === 'Təklif'}  onChange={handleInputChange}  /> 
                Təklif
              </label>
              <label>
                <input  type="radio" name='type' value="İrad"  checked={formData.type === 'İrad'} onChange={handleInputChange}/> 
                İrad
              </label>
              <label>
                <input type="radio"  name='type'  value="Digər" checked={formData.type === 'Digər'}  onChange={handleInputChange}/>
                 Digər
              </label>
            </div>
            
            <div>
              <h5>Mesajınız</h5>
              <textarea  name="message"  placeholder='Mesajınızı yazın...'   value={formData.message}  onChange={handleInputChange}  required ></textarea>
            </div>
            <button type="submit">Göndər</button>
          </form>

          
          {statusMessage && <p className="status-info-text" style={{marginTop: '15px', color: '#1b3b1b', fontWeight: 'bold'}}>{statusMessage}</p>}
        </div>
      </section>
    </>
  );
};

export default Suggestions;