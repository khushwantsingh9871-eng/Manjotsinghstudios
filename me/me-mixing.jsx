import React from 'react'
import bg from '../assets/4/overlay.png'
import anmol from '../assets/1/anmol.png'
import img from '../assets/6/img.png'
import headphone from '../assets/6/headphone.png'
import speaker from '../assets/6/speaker.png'

function Mixing() {
  return (
      <div className='overflow-hidden'>
        <div className='relative w-screen h-[200px] xs:h-[300px] ' >
          <img className='absolute top-0 left-0 h-full w-full bg-black' src={bg} alt="" />

          {/* content */}
          <div className='relative flex z-10 flex-col gap-1  text-[8px] xs:text-[11px] top-2 left-2 xs:top-6 xs:left-4'>
            <div className='flex gap-2'>
              <h1 className='border-2 border-black rounded-2xl w-fit bg-gradient-to-r from-[#cafcd8] to-[#96bdff] text-center  px-2 py-1'>STEM <br /> MASTERING</h1>
              <h1 className='border-2 border-[#00000061] rounded-2xl w-fit bg-[#9999997b] text-white  px-2 py-1 '>Finalizing Individual tracks <br /> for a cohesive Sound</h1>
            </div>
            <div className='flex gap-2'>
              <h1 className='border-2 border-black rounded-2xl w-fit bg-gradient-to-r from-[#cafcd8] to-[#96bdff] text-center  px-2 py-1 '>STERO <br /> MASTERING</h1>
              <h1 className='border-2 border-[#00000061] rounded-2xl w-fit bg-[#9999997b] text-white  px-2 py-1 '>producingthe final mix for<br /> distribution across platforms</h1>
            </div>
            <div className='flex gap-2 items-center'>
              <h1 className='border-2 border-black rounded-2xl w-fit bg-gradient-to-r from-[#cafcd8] to-[#96bdff] text-center px-2 py-1'>DOLBY ATMOS <br />MIXING & <br /> MASTERING</h1>
              <h1 className='border-2 border-[#00000061] rounded-2xl w-fit h-fit bg-[#9999997b] text-white  px-2 py-1 '>Elevating your sound with cutting- <br /> edge spatial audio technology</h1>
            </div>
          </div>

          {/* text */}
          <div className='absolute left-4 bottom-4'>

            <h1 className='text-white text-2xl xs:text-4xl leading-[0.9] '>MIXING & <br />MASTERING</h1>
          </div>

          {/* anmol */}
          <img className='absolute z-10 w-16 xs:w-20 top-2 xs:top-4 right-4' src={anmol} alt="" />

          {/* img */}
          <div className=' absolute w-52 xs:w-64  top-4 right-2 xs:top-6 xs:right-4'>

          <img className=' ' src={img} alt="" />
          </div>

          {/* headphone */}
          <img className='absolute w-12 xs:w-16 top-8 xs:top-12 right-28 xs:right-36' src={headphone} alt="" />

          {/* speaker */}
          <img className='absolute w-12 xs:w-16 bottom-0 right-40 xs:right-48 ' src={speaker} alt="" />

        
      </div>
    </div>
  )
}

export default Mixing
