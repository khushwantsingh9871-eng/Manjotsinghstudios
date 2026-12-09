
import bg from '../webP Static/Background/overlay.webp'
import background from '../webP Static/Background/background.webp'
import score from '../webP Static/Background/score.webp'


import { sanityClient } from '../lib/sanity'
import  ImageUrlBuilder  from '@sanity/image-url'

const builder =  ImageUrlBuilder(sanityClient)

function urlFor(source){
  return builder.image(source)
}

import { usePortfolio } from '../context/PortfolioContext'

function Background() {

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
        const backgroundData = data.background

  return (
    <div className='overflow-hidden'>
      {/* relative h-[230px] xs:h-[300px] flex justify-center sm:h-[400px] md:h-[520px] lg:h-[630px] xl:h-[800px] 2xl:h-[900px] 3xl:h-screen */}
      <div className='relative h-[230px] xs:h-[300px] flex justify-center sm:h-[400px] md:h-[520px] lg:h-[630px] xl:h-[800px] 2xl:h-[900px] 3xl:h-screen '>
        <img className='bg-black absolute top-0 left-0 h-full w-full' src={bg} alt="" />
        <img className='absolute' src={background} alt="" />
        <img className='absolute w-44 xs:w-52 sm:w-56 md:w-64  lg:w-80 xl:w-96 2xl:w-[500px] 3xl:w-[600px] z-10 right-0 top-0 xs:top-4 sm:top-8' src={score} alt="" />

        {/* poster */}
        <div className='absolute flex justify-center w-full h-full  items-end bottom-2 gap-1 xl:gap-2'>

          <img decoding="async" property='high' className=' w-[24%] rounded-md lg:rounded-xl'  src={urlFor(backgroundData.img1)} alt="" />
          
          <div className='flex w-[13%]  flex-col gap-1'> 
            <img decoding="async" property='high' className='w-[100%] rounded-md lg:rounded-xl' src={urlFor(backgroundData.img2)} alt="" />
            <img decoding="async" property='high' className='w-[100%] rounded-md lg:rounded-xl' src={urlFor(backgroundData.img3)} alt="" />
          </div>

          <img decoding="async" property='high'  className=' w-[25%] rounded-md lg:rounded-xl' src={urlFor(backgroundData.img4)} alt="" />
          <img decoding="async" property='high' className=' w-[24%] rounded-md lg:rounded-xl ' src={urlFor(backgroundData.img5)} alt="" />

        </div>

        

      </div>
    </div>
  )
}

export default Background
