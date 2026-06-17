import React from 'react'
import { useParams } from 'react-router-dom'
import '../productdetail/productdetail.css'

const ProductDetail = ({ data }) => {
  const { product } = useParams()
  const product_find = data?.find(item => item.id == product);


  
  const messageText = product_find 
    ? encodeURIComponent(`"Pistachio" saytından sifariş etmək istəyirəm:\nMəhsul: ${product_find.name}\nKod: ${product_find.id}`)
    : '';
  
  const whatsappLink = `https://wa.me/0123456789?text=${messageText}`; 

  return (
    <>
      <main className='premium-detail-page' data-aos="fade-up">
        <div className='premium-detail-container'>

         
          <div className='premium-detail-left'>
            <img
              className='premium-detail-img'
              src={`/images/${product_find?.image_url}`}
              alt={product_find?.name}
            />
          </div>

          
          <div className='premium-detail-right'>
            <span className='premium-detail-category'>{product_find?.category}</span>
            <h1 className='premium-detail-title'>{product_find?.name}</h1>
            <div className='premium-detail-price'>{product_find?.price} AZN</div>
            <div className='premium-detail-weight'>Çəki: {product_find?.weight}</div>
            <div className='premium-detail-code'>Məhsulun kodu: {product_find?.id}</div>
            
            {product_find && (
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noreferrer" 
                className="premium-whatsapp-btn"
              >
                WhatsApp ilə Sifariş Et
              </a>
            )}

            
          </div>

         
        </div>
      </main>
    </>
  )
}

export default ProductDetail