import React from 'react'
import Slider from '../pages/swiper/Slider'
import TrustSection from '../pages/trustsection/TrustSection'
import Choice from '../pages/Choice/Choice'
import Suggestions from '../pages/suggestion/Suggestions'


const Main = ({ data }) => {
  return (
    <>

      <Slider />

      <TrustSection />
      <Choice data={data} />
      <Suggestions />
    </>
  )
}

export default Main