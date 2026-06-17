import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Main from './components/Main'
import axios from 'axios'
import Aos from 'aos'
import 'aos/dist/aos.css';
import Products from './pages/product/Products'
import ProductDetail from './pages/productdetail/ProductDetail'
import Category from './pages/Category/Category'
import Contact from './pages/contact/Contact'
import About from './pages/About/About'
import Footer from './components/footer/Footer'
import Choice from './pages/Choice/Choice'
import Header from './components/header/Header'
import ScrollToTop from './pages/important/ScrollToTop'





const App = () => {

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    axios.get('http://localhost:8008/backend.php')
      .then(res => {
        setData(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.log(err)
        setLoading(false)

      })
  }, [])

  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
      easing: 'ease-in-out'
    })
  })

  return (
    <>
      
      
        
      
   
      <BrowserRouter>
        {loading ? <div>Loading</div> : (
          <>
          <ScrollToTop />
            <Header data={data} />
            <Routes>
              <Route path='/' element={<Main data={data} />} />
              <Route path='/products' element={<Products data={data} />} />
              <Route path='/products/:product' element={<ProductDetail data={data} />} />
              <Route path='/category/:categoryName' element={<Category data={data} />} />
              <Route path='/about' element={<About />} />
              <Route path='/contact' element={<Contact />} />
            


            </Routes>
            <Footer data={data} />
          </>
        )}
      </BrowserRouter>
    </>
  )
}

export default App
