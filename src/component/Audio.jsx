import React from 'react'
import bg from '../assets/9/overlay.png'
import audio from '../assets/9/audio.png'
import production from '../assets/9/production.png'
import img1 from "../assets/9/img1.png"
import img2 from "../assets/9/img2.png"
import img3 from "../assets/9/img3.png"
import img4 from "../assets/9/img4.png"
import img5 from "../assets/9/img5.png"




function Audio() {
  return (
    <div>
      <div className='relative flex justify-center items-center h-[200px] xs:h-[300px] sm:h-[400px] md:h-[520px] lg:h-[620px] xl:h-screen 2xl:h-[900px] 3xl:h-screen '>
        <img className='bg-black absolute top-0 left-0 h-full w-full' src={bg} alt="" />
        <div className=' flex flex-col  h-full w-[40%] justify-center items-center leading-[0.5] '>
            <img className='relative w-[70%]' src={audio} alt="" />
            <img className='absolute top-1/3 translate-x-4 xs:translate-x-6 sm:translate-x-8 md:translate-x-10 lg:translate-x-12 xl:translate-x-14 2xl:translate-x-16 3xl:translate-x-20  w-[30%] ' src={production} alt="" />
        </div>
        <div className=' h-[90%] w-[55%] h-[90%] justify-center items-center leading-[0.5] grid grid-cols-4 grid-rows-4 gap-1 md:gap-2 lg:gap-3'>
            
            <img decoding="async" property='high' className=" col-start-1 row-start-1 h-full w-full relative object-cover rounded-xl" src={img1} alt="" />
            <img  decoding="async" property='high' className=" col-start-2 row-start-1 h-full w-full relative object-cover rounded-xl" src={img2} alt="" />
            <img decoding="async" property='high'  className=" col-start-3 row-start-1 h-full w-full relative object-cover rounded-xl" src={img3} alt="" />
            <img  decoding="async" property='high' className=" col-start-4 row-start-1 row-span-2 h-full w-full relative object-cover rounded-xl" src={img4} alt="" />
            <img decoding="async" property='high'  className=" col-start-1 row-start-2 h-full w-full relative object-cover rounded-xl" src={img5} alt="" />
            <img  decoding="async" property='high' className=" col-start-2 col-span-2 row-start-2 row-span-2 h-full w-full relative object-cover rounded-xl" src={img5} alt="" />
            <img  decoding="async" property='high' className=" col-start-1  row-start-3 row-span-2 h-full w-full relative object-cover rounded-xl" src={img2} alt="" />
            <img  decoding="async" property='high' className=" col-start-2  row-start-4  h-full w-full relative object-cover rounded-xl" src={img3} alt="" />
            <img  decoding="async" property='high' className=" col-start-3  row-start-4  h-full w-full relative object-cover rounded-xl" src={img1} alt="" />
            <img  decoding="async" property='high' className=" col-start-4  row-start-4  h-full w-full relative object-cover rounded-xl" src={img3} alt="" />
            <img  decoding="async" property='high' className=" col-start-4  row-start-3  h-full w-full relative object-cover rounded-xl" src={img4} alt="" />


            


        </div>
        

        


        
      </div>
    </div>
  )
}

export default Audio
