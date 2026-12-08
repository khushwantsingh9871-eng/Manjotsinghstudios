import React from 'react'

import bg from '../assets/7/overlay.png'
import portfoli from '../assets/7/portfoli.png'
import project from '../assets/7/project.png'
import img1 from '../assets/7/img1.png'
import img2 from '../assets/7/img2.png'
import img3 from '../assets/7/img3.png'



function Project() {
  return (
    <div id='project' className='overflow-hidden'>
      
      <div className=' relative flex justify-center h-[250px] xs:h-[300px] sm:h-[400px] md:h-[550px] lg:h-[650px] xl:h-screen 2xl:h-[1050px] 3xl:h-screen '>

        <img  className='absolute bg-black top-0 left-0 w-full h-full' src={bg} alt="" />
        <img className='absolute top-0 left-0 w-full h-full' src={portfoli} alt="" />
        <img className='absolute  w-[23%] top-0 xs:top-4 right-6 ' src={project} alt="" />

        {/* poster */}
        <div className='absolute  flex w-[90%]  h-[60%]  justify-center bottom-2 '>
            <img decoding="async" property='high' src={img1} alt="" />
            <img decoding="async" property='high' src={img2} alt="" />
            <img decoding="async" property='high' src={img3} alt="" />
        </div>
        
      </div>

    </div>
  )
}

export default Project
