import React from 'react'
import { Link } from 'react-router-dom'

const Products = ({ data }) => {
  return (
    <>
      <section>
        <h1>Butun məhsullar</h1>
        <div className='products_card' >
          {
            data?.map(item => {
              return <div key={item.id} data-aos="fade-up">
                <Link to={`/products/${item.id}`}>
                  <div className='product_card'>
                    <img className='product_image' src={`/images/${item.image_url}`} alt={item.name} />
                    <div className='product-write'>
                      <h2>{item.name}</h2>
                      <h4>{item.category}</h4>
                      <h3>{item.price}</h3>
                      <h6>Məhsulun kodu:{item.id}</h6>
                    </div>
                  </div>
                </Link>
              </div>
            })
          }

        </div>
      </section>



    </>
  )
}

export default Products