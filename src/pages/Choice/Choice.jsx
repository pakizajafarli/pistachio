import React from 'react'
import { Link, useParams } from 'react-router-dom'
import '../Choice/choice.css'
const Choice = ({ data }) => {

  const choiceproduct = data?.filter(item => item.choice === 'secili');

  return (
    <>

      <section id='choice_section'>
        <h1 className='choice_h'>Seçilmiş məhsullar...</h1>
        <div className='products_card' >
          {
            choiceproduct.map(item => {
              return <div key={item.id} data-aos="fade-up"><Link to={`/products/${item.id}`}>
                <div className='product_card'>
                  <img className='product_image' src={`/images/${item.image_url}`} alt={item.name} />
                  <div className='product-write'>
                    <h2>{item.name}</h2>
                    <h4>{item.category}</h4>
                    <h3>{item.price}</h3>
                    <h6>Məhsulun kodu:{item.id}</h6>
                  </div>
                </div>
              </Link></div>
            })


          }

        </div>

      </section>











    </>
  )
}

export default Choice