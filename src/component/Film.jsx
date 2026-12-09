import React from 'react'
import bg from '../assets/4/overlay.png'
import bubble from '../webP Static/Films/bubble.webp'

import camer from '../webP Static/Films/camer.webp'
import img from '../assets/4/img.png'
import anmol from '../webP Static/Intero/anmol.webp'
import audio from '../webP Static/Films/audioproduction.webp'

import { usePortfolio } from '../context/PortfolioContext'
import { urlFor } from './Parts'

function Film() {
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
  return (
    <div className='w-screen relative flex items-center justify-center overflow-hidden'>
      {/* bg */}
      <img className='bg-[#000000f2] absolute top-0 left-0 w-full h-full object-cover bg-center' src={bg} alt="" />

      {/* main */}
      <div className='flex w-[90%] xl:h-screen md:h-[600px] sm:h-[420px] max-sm:h-auto max-sm:py-12 max-sm:pr-0 max-sm:flex-col pr-16 items-center justify-between'>

        {/* left */}
        <div className='flex flex-col w-[65%] max-sm:w-full h-[100%] max-sm:h-[220px] relative'>
           <img className='absolute w-[40vw] max-sm:w-[70vw] object-cover top-28 max-sm:top-10 left-16 max-sm:left-4' src={bubble} alt="" />
            <img className='absolute w-[14vw] max-sm:w-[28vw] top-20 max-sm:top-4 left-1' src={anmol} alt="" />
            <img className='absolute w-[24vw] max-sm:w-[45vw] z-20 top-[90px] max-sm:top-6 max-sm:left-[2%] left-[5%]' src={camer} alt="" />
            <img className='absolute z-10 w-[25vw] max-sm:w-[45vw] h-[18vw] max-sm:h-[32vw] object-cover top-28 max-sm:top-14 rotate-6 md:left-[42%] sm:left-[48%] max-sm:left-[45%] rounded-2xl' src={urlFor(data.Films.img)} alt="" />
            <div className='absolute inline text-white 2xl:text-8xl xl:text-7xl lg:text-6xl md:text-4xl sm:text-3xl max-sm:text-2xl font-extrabold   xl:top-[29vw] lg:top-[34vw] sm:top-[40vw] max-sm:top-[450px]  lg:left-20 max-sm:right-4'>
                <p>FILMS & SHORT</p> 
                <span className='flex items-center absolute 2xl:top-12 lg:top-4 md:top-2 sm:top-2 max-sm:top-2'>
                     FILM <img className='xl:w-96 pl-8 lg:w-80 w-52 max-sm:w-36 max-sm:pl-4' src={audio} alt="" />
                </span>
            </div>
        </div>

        {/* right */}
        <div className='text-white w-[35%] grid grid-cols-2 max-sm:w-full text-[100%] h-full sm:flex flex-col items-center max-sm:items-start sm:gap-4 gap-2 max-sm:gap-6 justify-center relative max-sm:mt-8'>
            <div className='w-full'>
                <h1 className='2xl:text-5xl lg:text-2xl md:text-xl s:text-lg max-sm:text-sm w-fit lg:border-4 border rounded-full px-8 max-sm:px-4 max-sm:py-1'>SOUND DESIGN</h1>
                <p className='text-xs xl:text-2xl md:text-sm pl-8 max-sm:pl-4 font-light sm:p-2 p-1'>CRAFTING 
                    IMMERSIVE<br/>
                    SOUNDSCAPES<br/>
                    THAT ENHANCE<br/>
                    STORYTELLING.
                </p>
            </div>
            <div className='w-full'>
                <h1 className='2xl:text-5xl lg:text-2xl md:text-xl s:text-lg max-sm:text-sm w-fit lg:border-4 border rounded-full px-8 max-sm:px-4 max-sm:py-1'>SOUND DESIGN</h1>
                <p className='text-xs xl:text-2xl md:text-sm sm:text-sm pl-8 max-sm:pl-4 font-light sm:p-2 p-1'>CRAFTING 
                    IMMERSIVE<br/>
                    SOUNDSCAPES<br/>
                    THAT ENHANCE<br/>
                    STORYTELLING.
                </p>
            </div>
            <div className='w-full'>
                <h1 className='2xl:text-5xl lg:text-2xl md:text-xl s:text-lg max-sm:text-sm w-fit lg:border-4 border rounded-full px-8 max-sm:px-4 max-sm:py-1'>SOUND DESIGN</h1>
                <p className='text-xs xl:text-2xl md:text-sm pl-8 max-sm:pl-4 font-light sm:p-2 p-1'>CRAFTING 
                    IMMERSIVE<br/>
                    SOUNDSCAPES<br/>
                    THAT ENHANCE<br/>
                    STORYTELLING.
                </p>
            </div>
            
        </div>

      </div>
    </div>
  )
}

export default Film