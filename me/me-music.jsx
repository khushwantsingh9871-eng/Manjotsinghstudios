import React from 'react'
import bg from '../assets/5/overlaybg.png'
import anmol from '../assets/1/anmol.png'
import buzz from '../assets/5/speak.png'
import img1 from '../assets/5/img1.png'
import img2 from '../assets/5/img2.png'
import img3 from '../assets/5/img3.png'

function Music() {
  return (
    <div className='relative w-screen '>
      <img className='absolute bg-[#000000]' src={bg} alt="" />
      <img className='absolute top-32 left-28' src={anmol} alt="" />
      
      {/* main div */}
      <div className=' w-full h-screen flex justify-center text-[#EAEAEA] items-end gap-4 '>

        {/* left */}
        <div className='relative flex flex-col w-[40%] h-[50%] bg-[#99999935] rounded-3xl text-[100px] leading-[0.9]  font-extrabold font-sans justify-end' >
          <h1 className='px-10 '>MUSIC </h1>
          <h1 className='px-10  pb-24'>PRODUCTION</h1>
          <img className='absolute top-0 left-96' src={buzz} alt="" />
        </div>

        {/* right */}
        <div className='relative w-[40%] h-[86%] bg-[#99999935] flex flex-col items-center  justify-center gap-8 rounded-3xl' >
          <div className='flex w-[85%] justify-between items-center'>
            <div className=' overflow-hidden rounded-3xl '>
              <img className='w-96 scale-125  justify-center items-center ' src={img1} alt="" />

            </div>
            <div className='text-center'>
              <h1 className='text-3xl font-mono'>COMPOSING</h1>
              <h3 className='text-2xl font-thin' >CREATING ORIGINAL <br />COMPOSTIONS <br /> TAILORED TO YOUR <br /> VISION.</h3>
            </div>
          </div>
          <div className='flex w-[85%] justify-between items-center'>
            <div className=' overflow-hidden rounded-3xl '>
              <img className='w-96 scale-125  justify-center items-center ' src={img2} alt="" />

            </div>
            <div className='text-center translate-x-10'>
              <h1 className='text-3xl font-mono'>MUSIC PROGRAMMING/<br/> ARRANGING</h1>
              <h3 className='text-2xl font-thin' >ARRANGING AND <br />PROGRAMMING MUSIC <br /> TO BRING YOUR <br /> IDEAS TO LIFE.</h3>
            </div>
          </div>
          <div className='flex w-[85%] justify-between items-center'>
            <div className=' overflow-hidden rounded-3xl '>
              <img className='w-96 scale-125  justify-center items-center ' src={img3} alt="" />

            </div>
            <div className='text-center'>
              <h1 className='text-3xl font-mono'>MELODYNE &<br /> TUNING</h1>
              <h3 className='text-2xl font-thin' >CREATING ORIGINAL <br />COMPOSTIONS <br /> TAILORED TO YOUR <br /> VISION.</h3>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default Music
