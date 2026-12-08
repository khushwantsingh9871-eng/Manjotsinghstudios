import React from 'react'
import bg from '../assets/4/overlay.png'
import bubble from '../assets/4/bubble.png'

import camer from '../assets/4/camera.png'
import img from '../assets/4/img.png'
import anmol from '../assets/4/anmol.png'
import audio from '../assets/4/audioproduction.png'

function Film() {
  return (
    <div className=' w-screen relative flex items-center justify-center overflow-hidden '>
      {/* bg */}
      <img className='bg-black absolute  top-0 left-0 w-full h-full object-cover bg-center' src={bg} alt="" />
      
        

      {/* main */}
      <div className='flex w-[90%] xl:h-screen md:h-[600px]   sm:h-[420px] max-sm:flex-col pr-16 items-center justify-between'>

        {/* left */}
        <div className='flex flex-col w-[65%] h-[100%]  relative'>
           <img className='absolute  w-[40vw] object-cover top-28 left-16 ' src={bubble} alt="" />
            <img className='absolute w-[14vw] top-20 left-1'  src={anmol} alt="" />
            <img className=' absolute w-[24vw] z-20 top-[90px] left-[5%] ' src={camer} alt="" />
            <img className='absolute z-10 w-[25vw] h-[18vw] object-cover top-28 rotate-6 md:left-[42%] sm:left-[48%] rounded-2xl ' src={img} alt="" />
            <div className=' absolute inline text-white 2xl:text-8xl xl:text-7xl lg:text-6xl md:text-4xl sm:text-3xl font-extrabold xl:top-[29vw] lg:top-[34vw] sm:top-[40vw] left-20 lg:left-20 '>
                <p>FILMS & SHORT</p> 
                <span className='flex items-center absolute 2xl:top-12 lg:top-4 md:top-2 sm:top-2'>
                     FILM <img  className='xl:w-96 pl-8 lg:w-80 w-52' src={audio} alt="" />
                    </span>
            </div>
        </div>

        {/* right */}
        <div className='text-white w-[35%] text-[100%] h-full flex flex-col items-center sm:gap-4 gap-2 justify-center relative'>
            <div className='w-full'>
                <h1 className='2xl:text-5xl lg:text-2xl md:text-xl s:text-lg  max-sm:text-xs w-fit lg:border-4 border rounded-full px-8'>SOUND DESIGN</h1>
                <p className='text-xs xl:text-2xl md:text-sm pl-8 font-light sm:p-2 p-1'>CRAFTING 
                    IMMERSIVE<br/>
                    SOUNDSCAPES<br/>
                    THAT ENHANCE<br/>
                    STORYTELLING.
                </p>
            </div>
            <div className='w-full'>
                <h1 className='2xl:text-5xl  lg:text-2xl md:text-xl s:text-lg max-sm:text-xs w-fit lg:border-4 border rounded-full px-8'>SOUND DESIGN</h1>
                <p className='text-xs xl:text-2xl md:text-sm sm:text-sm pl-8 font-light sm:p-2 p-1'>CRAFTING 
                    IMMERSIVE<br/>
                    SOUNDSCAPES<br/>
                    THAT ENHANCE<br/>
                    STORYTELLING.
                </p>
            </div>
            <div className='w-full'>
                <h1 className='2xl:text-5xl lg:text-2xl md:text-xl s:text-lg max-sm:text-xs w-fit lg:border-4 border rounded-full  px-8'>SOUND DESIGN</h1>
                <p className='text-xs xl:text-2xl md:text-sm  pl-8 font-light sm:p-2 p-1'>CRAFTING 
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
