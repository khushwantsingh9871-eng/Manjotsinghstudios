import React from 'react'

import bg from '../webP Static/Projects/overlay.webp'
import portfoli from '../webP Static/projects/portfoli.webp'
import project from '../webP Static/Projects/projects.webp'


import { sanityClient } from '../lib/sanity'
import  ImageUrlBuilder  from '@sanity/image-url'

const builder =  ImageUrlBuilder(sanityClient)

function urlFor(source){
  return builder.image(source)
}

import { usePortfolio } from '../context/PortfolioContext'


function Project() {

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
          const projects = data.projects

  return (
    <div id='project' className='overflow-hidden'>
      
      <div className=' relative flex justify-center h-[250px] xs:h-[300px] sm:h-[400px] md:h-[550px] lg:h-[650px] xl:h-[750px] 2xl:h-[1050px] 3xl:h-screen '>

        <img  className='absolute bg-black top-0 left-0 w-full h-full' src={bg} alt="" />
        <img className='absolute top-0 left-0 w-full h-full' src={portfoli} alt="" />
        <img className='absolute  w-[23%] top-0 xs:top-4 right-6 ' src={project} alt="" />

        {/* poster */}
        <div className='absolute  flex w-[90%]  h-[55%]  justify-center bottom-2 '>
            <img decoding="async" property='high' className='rounded-md' src={urlFor(projects.img1)} alt="" />
            <img decoding="async" property='high' className='rounded-md ' src={urlFor(projects.img2)} alt="" />
            <img decoding="async" property='high' className='rounded-md' src={urlFor(projects.img3)} alt="" />
        </div>
        
      </div>

    </div>
  )
}

export default Project
