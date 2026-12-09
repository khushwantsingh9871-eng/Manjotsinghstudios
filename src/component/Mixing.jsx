import bg from '../webP Static/Films/overlay.webp'
import anmol from '../webP Static/Intero/anmol.webp'
import headphone from '../webP Static/Mixing/headphone.webp'
import speaker from '../webP Static/Mixing/speaker.webp'

import { sanityClient } from '../lib/sanity'
import  ImageUrlBuilder  from '@sanity/image-url'

const builder =  ImageUrlBuilder(sanityClient)

function urlFor(source){
  return builder.image(source)
}

import { usePortfolio } from '../context/PortfolioContext'
function Mixing() {
  
  const {data,loading,error} = usePortfolio()
  if (loading) {
        return (
          <div className="min-h-screen flex items-center justify-center bg-black text-white">
            Loading About Section...
          </div>
        );
      }

      if (error) {
        return (
          <div className="min-h-screen flex items-center justify-center bg-black text-white">
            {error}
          </div>
        );
      }

      if (!data.manjot) {
        return (
          <div className="min-h-screen flex items-center justify-center bg-black text-white">
            No About Section found. Create and publish one in Sanity Studio.
          </div>
        );
      }
      const music = data.music
  return (
      <div className='overflow-hidden'>
        <div className='relative w-screen h-[200px] xs:h-[300px] sm:h-[400px] md:h-[520px] lg:h-[620px] xl:h-screen 2xl:h-[900px] 3xl:h-screen' >
          <img className='absolute top-0 left-0 h-full w-full bg-black' src={bg} alt="" />

          {/* content */}
          <div className='relative flex z-10 flex-col gap-1 2xl:gap-4 lg:gap-3  text-[8px] xs:text-[11px] sm:text-[15px] md:text-[19px] lg:text-[24px] xl:text-[32px] 2xl:text-[41px] 3xl:text-[46px] top-2 left-2 2xl:top-12 2xl:left-12  xs:top-6  md:top-8 xs:left-4 md:left-6'>
            <div className='flex gap-2 2xl:gap-4'>
              <h1 className='border-2 border-black rounded-2xl md:rounded-3xl 2xl:rounded-[40px] w-fit bg-gradient-to-r from-[#cafcd8] to-[#96bdff] text-center  px-2 py-1 lg:px-3 lg:py-0 lg:leading-[1.2]'>STEM <br /> MASTERING</h1>
              <h1 className='border-2 border-[#00000061] rounded-2xl md:rounded-3xl 2xl:rounded-[40px] w-fit bg-[#9999997b] text-white  px-2 py-1 '>Finalizing Individual tracks <br /> for a cohesive Sound</h1>
            </div>
            <div className='flex gap-2 2xl:gap-4'>
              <h1 className='border-2 border-black rounded-2xl md:rounded-3xl 2xl:rounded-[40px] w-fit bg-gradient-to-r from-[#cafcd8] to-[#96bdff] text-center  px-2 py-1 lg:leading-[1.2] '>STERO <br /> MASTERING</h1>
              <h1 className='border-2 border-[#00000061] rounded-2xl md:rounded-3xl 2xl:rounded-[40px] w-fit bg-[#9999997b] text-white  px-2 py-1 '>Producingthe final mix for<br /> distribution across platforms</h1>
            </div>
            <div className='flex gap-2 items-center 2xl:gap-4'>
              <h1 className='border-2 border-black rounded-2xl md:rounded-3xl 2xl:rounded-[40px] w-fit bg-gradient-to-r from-[#cafcd8] to-[#96bdff] text-center px-2 py-1 lg:leading-[1.2]'>DOLBY ATMOS <br />MIXING & <br /> MASTERING</h1>
              <h1 className='border-2 border-[#00000061] rounded-2xl md:rounded-3xl 2xl:rounded-[40px] w-fit h-fit bg-[#9999997b] text-white  px-2 py-1 '>Elevating your sound with cutting- <br /> edge spatial audio technology</h1>
            </div>
          </div>

          {/* text */}
          <div className='absolute left-4 md:left-8 bottom-4 sm:bottom-6 md:bottom-12 '>

            <h1 className='text-white text-2xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 3xl:text-9xl  leading-[0.9]  '>MIXING & <br />MASTERING</h1>
          </div>

          {/* anmol */}
          <img className='absolute z-10 w-16 xs:w-20 sm:w-28 md:w-36 xl:w-48 2xl:w-72 top-2 xs:top-4 md:top-8 3xl:top-12 right-4 md:right-8 3xl:right-12' src={anmol} alt="" />

          {/* img */}
          <div className=' absolute w-52 xs:w-64 sm:w-80 md:w-[450px] lg:w-[550px] xl:w-[720px] 2xl:w-[830px] 3xl:w-[1000px] flex top-4 xs:top-6 sm:top-10 right-2  xs:right-4 xl:right-8 '>

          <img className=' ' decoding="async" property='high' src={urlFor(data.mixing.img)} alt="" />
          </div>

          {/* headphone */}
          <img className='absolute w-12 xs:w-16 sm:w-24 lg:w-32 xl:w-40 2xl:w-48 top-8 xs:top-12 md:top-20 lg:top-24 xl:top-32 3xl:top-56 right-28 xs:right-36 md:right-52 lg:right-72 xl:right- 2xl:right-[450px] 3xl:right-[600px]' src={headphone} alt="" />

          {/* speaker */}
          <img className='absolute w-12 xs:w-16 sm:w-20 lg:w-28 xl:w-36 3xl:w-48 bottom-0 right-40 xs:right-48 sm:right-64 md:right-80 lg:right-[450px] xl:right-[500px] 3xl:right-[800px]' src={speaker} alt="" />

        
        </div>
      </div>
  )
}

export default Mixing
