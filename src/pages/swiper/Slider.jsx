
import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../swiper/slider.css';


import { Navigation, Pagination, Mousewheel, Keyboard, Autoplay } from 'swiper/modules';


const Slider = () => {
    return (
        <Swiper
            cssMode={true}
            navigation={true}
            pagination={true}
            mousewheel={true}
            keyboard={true}
            loop={true}
            autoplay={{
                delay: 3500, 
                disableOnInteraction: false, 
            }}
            modules={[Navigation, Pagination, Mousewheel, Keyboard, Autoplay]}
            className="mySwiper">
            
            
            <SwiperSlide><div className="slide-content">
                <h1>Xoş Gəlmisiniz</h1>
               <p className='first'>Pistachio dünyasında şirin bir səyahət.</p>
            </div>
            <img src="/swiper/banner1.png" alt="" /></SwiperSlide>

            <SwiperSlide><div className="slide-content">
             
                <p className='second' >Balaca xoşbəxtliklər: Rəngbərəng drajeler və premium şokoladlar.
                    Günə enerji qat: Xırtıldayan və sağlam çeşidlər.
                    Ən təzə çərəzlər, ən təbii quru meyvələr.
                    Təbiətin bizə bəxş etdiyi ən dadlı enerji.
                </p>
            </div><img src="/swiper/banner4.jpg" alt="" /></SwiperSlide>

            <SwiperSlide><div className="slide-content">

                
            </div><img src="/swiper/banner2.png"alt="" /></SwiperSlide>

            
        </Swiper>
    )
}

export default Slider
