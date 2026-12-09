import bg from '../webP Static/Parts/bg.webp'
import overlay from '../webP Static/Parts/overlay.webp'

import arowup from '../webP Static/Parts/arowup.webp'

import { usePortfolio } from '../context/PortfolioContext'

// import { sanityClient } from '../lib/sanity'
// import imageUrlBuilder from '@sanity/image-url'

// const builder = imageUrlBuilder(sanityClient)
// function urlFor(source){
//   return builder.image(source)
// }
import { sanityClient } from '../lib/sanity';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source) {
  return builder.image(source);
}


function Parts() {
  
  const{data,loading,error} = usePortfolio()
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
      const mixing = data.mixing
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
  const parts = data.parts

  return (
    <div id='parts' className='relative w-screen   overflow-hidden'>

  {/* Background */}
  <img
    className='absolute top-0  left-0 h-full w-full  object-cover bg-[#000000f6]'
    src={bg}
    alt=""
    decoding="async"
    property='high'
  />

  <img
    className='absolute top-0 left-0 h-full w-full object-cover'
    src={overlay}
    alt=""
    decoding="async"
    property='high'
  />

  {/* Cards */}
  <div className='relative overflow-hidden flex w-full gap-6 px-4 py-10 max-md:flex-col   lg:flex-row items-center justify-center lg:min-h-screen text-white font-bold '>

    {/* Card 1 */}
    <div className='bg-[#9999995e] flex flex-col items-center max-md:flex-row  max-md:gap-0 pt-6 rounded-3xl w-full sm:w-[80%] md:w-[60%] lg:w-[22%]  min-h-[120px] gap-5 shadow-2xl hover:border hover:scale-105 duration-300 p-4'>

      <div className='flex flex-col max-md:w-[90%] items-center gap-4'>

        <h1 className='text-center text-lg md:text-xl max-md:text-xs'>Film/Short films</h1>

        <div className='w-[90%] max-md:w-[70%] max-sm:w-[95%]  h-56 rounded-2xl  overflow-hidden max-lg:h-[40%]'>
          <img
             decoding="async" property='high'
            className='w-full   h-full  scale-125 object-cover'
            src={urlFor(parts.Film)}
            alt=""
            />
        </div>
      </div>

      <div className='w-full  flex flex-col gap-4 text-sm md:text-base'>
        <div className='flex justify-between  items-center'>
          <h1>Features</h1>
          <img decoding="async" property='high' className='w-5 h-5' src={arowup} alt="" />
        </div>

        <ul className='flex flex-col gap-4 list-disc pl-5 font-normal max-lg:gap-1'>
          <li>Background Score</li>
          <hr />
          <li className='max-lg:w-[90%]'>Sound design/Foley Sound</li>
          <hr />
          <li>Vocal Dubbing</li>
        </ul>
      </div>
    </div>

    {/* Card 2 */}
    <div className='bg-[#9999995e] flex flex-col items-center max-md:flex-row max-md:flex-row-reverse pt-6 rounded-3xl w-full sm:w-[80%] md:w-[60%] lg:w-[22%] min-h-[120px] gap-5 shadow-2xl hover:border hover:scale-105 duration-300 p-4'>
      
      <div className='flex flex-col max-md:w-[90%]  items-center gap-4'>

        <h1 className='text-center text-lg md:text-xl max-md:text-xs'>Music Productions</h1>

        <div className='w-[90%] max-md:w-[70%] max-sm:w-full h-56 rounded-2xl  overflow-hidden max-lg:h-[60%]'>
          <img
            decoding="async" property='high'
            className='w-full h-full  object-cover'
            src={urlFor(parts.Music)}
            alt=""
            />
        </div>
      </div>

      <div className='w-full flex flex-col gap-4 text-sm md:text-base'>
        <div className='flex justify-between items-center'>
          <h1>Features</h1>
          <img className='w-5 h-5' src={arowup} alt="" />
        </div>

        <ul className='flex flex-col gap-4 list-disc pl-5 font-normal max-lg:gap-1'>
          <li>Music</li>
          <hr />
          <li>Composing</li>
          <hr />
          <li>Music Programming</li>
          <hr />
          <li>Melodyne & Tuning</li>
        </ul>
      </div>
    </div>

    {/* Card 3 */}
    <div className='bg-[#9999995e] flex flex-col  items-center max-md:flex-row  pt-6 rounded-3xl w-full  sm:w-[80%] md:w-[60%] lg:w-[22%] min-h-[120px] gap-5 shadow-2xl hover:border hover:scale-105 duration-300 p-4 '>

      <div className='flex flex-col max-md:w-[90%] items-center gap-4'>

        <h1 className='text-center text-lg md:text-xl max-md:text-xs'>Mix & Master</h1>

        <div className='w-[90%] max-md:w-[70%] max-sm:w-full h-56 rounded-2xl overflow-hidden max-lg:h-[60%]'>
          <img
            className='w-full h-full scale-125 object-cover'
            src={urlFor(parts.Mixing)}
            alt=""
            />
        </div>
      </div>

      <div className='w-full flex  flex-col gap-4 text-sm md:text-base'>
        <div className='flex justify-between items-center'>
          <h1>Features</h1>
          <img className='w-5 h-5' src={arowup} alt="" />
        </div>

        <ul className='flex flex-col gap-4 list-disc pl-5 font-normal max-lg:gap-1'>
          <li>Stem Mastering</li>
          <hr />
          <li>Dolby Atmos Mixing & Mastering</li>
          <hr />
          <li>Stereo Mastering</li>
        </ul>
      </div>
    </div>

  </div>
</div>
  )
}

export default Parts
