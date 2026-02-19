import React, { useEffect } from 'react'
import Slider from 'react-slick';

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import headset from '../assets/headset.jpg'
import earbuds from '../assets/earbuds.jpg'
import dslr from '../assets/dslr.jpg'
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows : false
  };

  useEffect(()=>{
AOS.init({
  offset:100,
  duration: 500,
  easing : 'ease-in-out',

});
AOS.refresh();

  },[])
return (
  <div className="relative w-full h-[600px]">

    {/* Background Image */}
    <img
      src={dslr}
      alt="dslr"
      className="absolute w-full h-full object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute w-full h-full bg-black opacity-50"></div>

    {/* Content - LEFT SIDE */}
    <div className="absolute w-full h-full flex flex-col justify-center items-start px-16 z-10">
      
      <h1
        data-aos="zoom-in"
        className="text-yellow-400 border border-yellow-400 px-6 py-2 text-xl mb-6"
      >
        Get upto Discounts 80% off
      </h1>

      <h1
        data-aos="zoom-in"
        data-aos-delay="100"
        className="text-white lg:text-[120px] text-[60px] uppercase font-bold lg:leading-[120px] leading-[70px]"
      >
        DSLR 360 <br /> Camera
      </h1>

    </div>

  </div>
);



}

export default Hero