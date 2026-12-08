import React from 'react'
import bg from '../assets/8/overlay.png'
import background from '../assets/8/background.png'
import score from '../assets/8/score.png'
import img1 from '../assets/8/img1.png'
import img2 from '../assets/8/img2.png'
import img3 from '../assets/8/img3.png'
import img4 from '../assets/8/img4.png'
import img5 from '../assets/8/img5.png'



function Background() {
  return (
    <div className='overflow-hidden'>
      {/* relative h-[230px] xs:h-[300px] flex justify-center sm:h-[400px] md:h-[520px] lg:h-[630px] xl:h-[800px] 2xl:h-[900px] 3xl:h-screen */}
      <div className='relative h-[230px] xs:h-[300px] flex justify-center sm:h-[400px] md:h-[520px] lg:h-[630px] xl:h-[800px] 2xl:h-[900px] 3xl:h-screen '>
        <img className='bg-black absolute top-0 left-0 h-full w-full' src={bg} alt="" />
        <img className='absolute' src={background} alt="" />
        <img className='absolute w-44 xs:w-52 sm:w-56 md:w-64  lg:w-80 xl:w-96 2xl:w-[500px] 3xl:w-[600px] z-10 right-0 top-0 xs:top-4 sm:top-8' src={score} alt="" />

        {/* poster */}
        <div className='absolute flex justify-center w-full h-full  items-end bottom-0 gap-1 xl:gap-2'>
{/* https://youtu.be/HuXjEJhqxDk?si=nVp3OHI_Ini8FRUT */}

          <a
              href="https://youtu.be/HuXjEJhqxDk?si=nVp3OHI_Ini8FRUT"
              target="_blank"
              rel="noopener noreferrer"
              // className="block w-full"
              className=' w-[20%] rounded-md lg:rounded-xl'
            >

            <img decoding="async" property='high'  src={img1} alt="" />
          </a>
          <div className='flex w-[13%] rounded-md lg:rounded-xl flex-col gap-1'> 
            <img decoding="async" property='high' className='w-[100%]' src={img2} alt="" />
            <img decoding="async" property='high' className='w-[100%]' src={img3} alt="" />
          </div>
          <img decoding="async" property='high'  className=' w-[25%] rounded-md lg:rounded-xl' src={img4} alt="" />
          <img decoding="async" property='high' className=' w-[24%] rounded-md lg:rounded-xl ' src={img5} alt="" />

        </div>

        {/* <div className='absolute  flex justify-center items-center bottom-0 gap-1 xl:gap-2'>

          <img className=' w-20 xs:w-28 sm:w-36 md:w-44 lg:w-60 xl:w-80 2xl:w-96 3xl:w-[500px]' src={img1} alt="" />
          <div className='flex flex-col gap-1'> 
            <img className=' w-16 xs:w-20 sm:w-32 lg:w-44 xl:w-56 2xl:w-64 3xl:w-80' src={img2} alt="" />
            <img className=' w-16 xs:w-20 sm:w-32 lg:w-44 xl:w-56 2xl:w-64 3xl:w-80 ' src={img3} alt="" />
          </div>
          <img className=' w-28 xs:w-32 sm:w-48 md:w-56  lg:w-72 xl:w-96 2xl:w-[450px] 3xl:w-[600px] rounded-md lg:rounded-xl' src={img4} alt="" />
          <img className=' w-24 xs:w-32 sm:w-40 md:w-52 lg:w-64 xl:w-[350px] 2xl:w-[430px] 3xl:w-[550px] rounded-md lg:rounded-xl' src={img5} alt="" />

        </div> */}
         {/* content  */}

      </div>
    </div>
  )
}

export default Background
