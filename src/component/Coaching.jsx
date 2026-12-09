import React from 'react'


import bg from '../webP Static/Coaching/overlay.webp'
import coaching from '../webP Static/Coaching/coaching.webp'
import anmol from '../webP Static/Intero/anmol.webp'

import { sanityClient } from '../lib/sanity'
import  ImageUrlBuilder  from '@sanity/image-url'

const builder =  ImageUrlBuilder(sanityClient)

function urlFor(source){
  return builder.image(source)
}

import { usePortfolio } from '../context/PortfolioContext'

function Coaching() {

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
            const coachingData = data.coaching

  return (
    <div id='coaching' className='overflow-hidden'>
        <div className='relative flex justify-center items-center w-full h-[240px] xs:h-[300px] sm:h-[400px] md:h-[520px] lg:h-[620px] xl:h-[800px] 2xl:h-[1200px] 3xl:h-screen'>

            <img className='bg-black absolute top-0 left-0 w-full h-full' src={bg} alt="" />
            <img className='absolute w-[15%] top-4 left-2' src={anmol} alt="" />
                <img className='absolute top-4 w-[35%]  z-20 left-1/4 -translate-x-1/2' src={coaching} alt="" />
            
            
            {/* left */}
            <div className='relative top-4   text-white w-[100%]  rounded-2xl mx-2 h-[65%] text-[7px] xs:text-[8px] sm:text-[11px] md:text-[14px] lg:text-[17px] xl:text-[20px] xl:mx-6 2xl:text-[25px] 3xl:text-[32px] flex justify-center items-center bg-[#99999942] text-center'>
                {/* <p className=' flex mx-1 '>With over seven years of experience teaching music production, recording, and mixing/mastering, I have had the honor of mentoring students as they navigate their musical journeys. My diverse background allows me to provide a well-rounded and engaging learning experience, covering a wide range of techniques and technologies.
                    <br/><br/>
My approach focuses on practical learning and staying up to date with industry trends, ensuring my students receive the most relevant education possible. I believe in fostering a supportive environment where everyone can grow and succeed in audio production.</p> */}
                <div className='w-[92%]'>{coachingData?.description.split("|").map((txt,index)=>(
                    <p >{txt}</p>
                    
                ))}</div>
            </div>

            {/* right */}
            <div className=' h-[90%] flex justify-start items-center gap-2 -top-4 flex-col relative w-full'>
                <img decoding="async" property='high' className='rounded-lg md:rounded-2xl xl:rounded-3xl' src={urlFor(coachingData?.img1)} alt="" />
                <img  decoding="async" property='high' className='rounded-lg md:rounded-2xl xl:rounded-3xl' src={urlFor(coachingData?.img2)} alt="" />
            </div>

        </div>

      
    </div>
  )
}

export default Coaching
