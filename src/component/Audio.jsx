import bg from '../avif/Audio/overlay.avif'
import audioTxt from '../avif/Audio/audio.avif'
import production from '../avif/Audio/production_converted.avif'


// import { sanityClient } from '../lib/sanity'
// import  ImageUrlBuilder  from '@sanity/image-url'

// const builder =  ImageUrlBuilder(sanityClient)

// function urlFor(source){
//   return builder.image(source)
// }
import { urlFor } from '../lib/sanity'

import { usePortfolio } from '../context/PortfolioContext'


function Audio() {

  const {data} = usePortfolio()
      
          const audio = data.audio

  return (
    <div>
      <div className='relative flex justify-center items-center h-[200px] xs:h-[300px] sm:h-[400px] md:h-[520px] lg:h-[620px] xl:h-screen 2xl:h-[900px] 3xl:h-screen '>
        <img loading="lazy" decoding="async" className='bg-black absolute top-0 left-0 h-full w-full' src={bg} alt="" />
        <div className=' flex flex-col  h-full w-[40%] justify-center items-center leading-[0.5] '>
            <img loading="lazy" decoding="async" className='relative w-[70%]' src={audioTxt} alt="" />
            <img loading="lazy" decoding="async" className='absolute top-1/3 translate-x-4 xs:translate-x-6 sm:translate-x-8 md:translate-x-10 lg:translate-x-12 xl:translate-x-14 2xl:translate-x-16 3xl:translate-x-20  w-[30%] ' src={production} alt="" />
        </div>
        <div className=' h-[90%] w-[55%]  justify-center items-center leading-[0.5] grid grid-cols-4 grid-rows-4 gap-1 md:gap-2 lg:gap-3'>
            
            <img loading="lazy" decoding="async" property='high' className=" col-start-1 row-start-1 h-full w-full relative object-contain rounded-xl" src={urlFor(audio.img1)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-2 row-start-1 h-full w-full relative object-cover rounded-xl" src={urlFor(audio.img2)} alt="" />
            <img loading="lazy" decoding="async" property='high'  className=" col-start-3 row-start-1 h-full w-full relative object-cover rounded-xl" src={urlFor(audio.img3)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-4 row-start-1 row-span-2 h-full w-full relative scale-105 object-contain rounded-xl" src={urlFor(audio.img4)} alt="" />
            <img loading="lazy" decoding="async" property='high'  className=" col-start-1 row-start-2 h-full w-full relative object-cover rounded-xl" src={urlFor(audio.img5)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-2 col-span-2 row-start-2 row-span-2 h-full w-full  relative object-contain rounded-xl" src={urlFor(audio.img6)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-1  row-start-3 row-span-2 h-full w-full relative scale-105 object-contain rounded-xl" src={urlFor(audio.img7)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-2  row-start-4  h-full w-full relative object-cover rounded-xl" src={urlFor(audio.img8)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-3  row-start-4  h-full w-full relative object-cover rounded-xl" src={urlFor(audio.img9)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-4  row-start-4  h-full w-full relative object-contain rounded-xl" src={urlFor(audio.img10)} alt="" />
            <img loading="lazy" decoding="async" property='high' className=" col-start-4  row-start-3  h-full w-full relative object-cover rounded-xl" src={urlFor(audio.img11)} alt="" />


            


        </div>
        

        


        
      </div>
    </div>
  )
}

export default Audio
