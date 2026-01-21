import React from 'react'
import img_27 from "../assets/image 27.png"
import img_28 from "../assets/image 28.png"
import img_29 from "../assets/image 29.png"
import img_30 from "../assets/image 30.png"
import img_31 from "../assets/image 31.png"

const Patner = () => {
  return (
    <>
      <section className="patners col-sm-12">
            <div className="patner-img ">
                <img src={img_27} alt=""/>
                <img src={img_28} alt=""/>
                <img src={img_29} alt=""/>
        <img src={img_30} className="object-fit-contain"/>
                <img src={img_31} className="object-fit-contain"/>
                <img src={img_27} alt=""/>
                <img src={img_28} alt=""/>

            </div>
        </section>
    </>
  )
}

export default Patner
