import React from 'react'
import { LuLeaf } from "react-icons/lu";
import { LuPackage } from "react-icons/lu";
import { LuSparkles } from "react-icons/lu";
import { LuGift } from "react-icons/lu";
import { LuCrown } from "react-icons/lu";
import '../trustsection/trustsection.css'

const TrustSection = () => {
    return (
        <>
            <section>
                <h1>Niyə Biz?</h1>
                <div className='container'>
                    <div data-aos="fade-up-right">
                        <div className='box'>

                            <h6><LuLeaf />100% Təbii məhsul </h6>
                            <h6><LuPackage />Sürətli və Təhlükəsiz Çatdırılma </h6>
                            <h6><LuSparkles />Premium Keyfiyyət </h6>
                        </div>
                    </div>


                    <div data-aos="fade-up-left">
                        <div className='box'>
                            <h1></h1>
                            <h6><LuGift />Xüsusi Hədiyyəlik Setlər </h6>
                            <h6><LuSparkles />Damaq Dadınıza Görə Seçimlər </h6>
                            <h6><LuCrown />Yüksək standart </h6>
                        </div>
                    </div>

                </div>


            </section>

        </>
    )
}

export default TrustSection