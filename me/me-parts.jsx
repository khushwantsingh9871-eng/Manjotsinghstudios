import React from 'react'
import bg from '../assets/3/bg.png'
import overlay from '../assets/10/overlay.png'
import star from '../assets/3/blurstar.png'

import img1 from '../assets/3/img1.png'
import img2 from '../assets/3/img2.png'
import img3 from '../assets/3/img3.png'

import arowup from '../assets/3/arowup.png'

function Parts() {
  return (
    <div>
      <div className='relative flex  w-screen h-screen overflow-hidden'>
        <img className='absolute bg-[#000000f1]' src={bg} alt="" />
        <img className='absolute bg-[#00000080]' src={overlay} alt="" />
        {/* <img className='  -right-[150px] absolute top-[450px] overflow-cover' src={star}></img> */}
        
        <div className='flex absolute w-full h-full gap-4 justify-center items-center text-white font-bold text-xl '>
            <div className='bg-[#9999995e] flex flex-col items-center pt-6 rounded-3xl h-[50%]  w-[17%] gap-5 shadow-2xl hover:border hover:scale-105 duration-300'>
                <h1 className='text-center'>Film/Short films</h1>
                {/* <img className='w-[320px] rounded-2xl  object-cover' src={img1} alt="" /> */}
                <div className='w-[80%] h-[80%] rounded-2xl overflow-hidden '>
                <img  
                    className='w-full h-full scale-125  object-cover'
                    src={img1}
                    alt=""
                />
                </div>
                <div className='w-[80%] h-full flex flex-col gap-4 '>
                    <div className='flex  justify-between'>
                        <h1 className=''>Features</h1>
                        <img className='w-6 h-6' src={arowup} alt="" />
                    </div> 
                    <div className='flex flex-col gap-4'>
                        <li className=''>Background Score</li>
                        
                        <hr/>
                        <li>Sound design/Foley Sound</li>
                        <hr/>
                        <li>Vocal Dubbing</li>
                    </div>                    
                </div>
            </div>
            <div className='bg-[#9999995e] flex flex-col items-center pt-4 rounded-3xl h-[58%]  w-[18%] gap-5 shadow-2xl hover:border hover:scale-105 duration-300'>
                <h1 className='text-center'>Music Productions</h1>
                {/* <img className='w-[320px] rounded-2xl  object-cover' src={img1} alt="" /> */}
                <div className='w-[80%] h-[80%] rounded-2xl overflow-hidden '>
                <img  
                    className='w-full h-full scale-125  object-cover'
                    src={img2}
                    alt=""
                />
                </div>
                <div className='w-[80%] h-full flex flex-col gap-2 '>
                    <div className='flex  justify-between'>
                        <h1 className=''>Features</h1>
                        <img className='w-6 h-6' src={arowup} alt="" />
                    </div> 
                    <div className='flex flex-col gap-4'>
                        <li className=''>Music</li>
                        
                        <hr/>
                        <li>Composing</li>
                        <hr/>
                        <li>Music Programming</li>
                        <hr/>
                        <li>Melodyne & Tuning</li>
                    </div>                    
                </div>
            </div>
            <div className='bg-[#9999995e] flex flex-col items-center pt-6 rounded-3xl h-[50%]  w-[20%] gap-5 shadow-2xl hover:border hover:scale-105 duration-300'>
                <h1 className='text-center'>Mix & Master</h1>
                {/* <img className='w-[320px] rounded-2xl  object-cover' src={img1} alt="" /> */}
                <div className='w-[80%] h-[80%] rounded-2xl overflow-hidden '>
                <img  
                    className='w-full h-full scale-125  object-cover'
                    src={img3}
                    alt=""
                />
                </div>
                <div className='w-[80%] h-full flex flex-col gap-4 '>
                    <div className='flex  justify-between'>
                        <h1 className=''>Features</h1>
                        <img className='w-6 h-6' src={arowup} alt="" />
                    </div> 
                    <div className='flex flex-col gap-4'>
                        <li className=''>stem Mastering</li>
                        
                        <hr/>
                        <li>Dolby Atmos Mixing & Mastering</li>
                        <hr/>
                        <li>Stero Mastering</li>
                    </div>                    
                </div>
            </div>
           
        </div>

      </div>
    </div>
  )
}

export default Parts
