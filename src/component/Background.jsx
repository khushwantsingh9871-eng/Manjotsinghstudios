
import bg from '../avif/background/overlay.avif'
import background from '../avif/background/background.avif'
import score from '../avif/background/score.avif'


// import { sanityClient } from '../lib/sanity'
// import  ImageUrlBuilder  from '@sanity/image-url'

// const builder =  ImageUrlBuilder(sanityClient)

// function urlFor(source){
//   return builder.image(source)
// }
import { urlFor } from '../lib/sanity'

import { usePortfolio } from '../context/PortfolioContext'

function Background() {

  const {data} = usePortfolio()
    
        const backgroundData = data.background

  return (
    <div className='overflow-hidden'>
      {/* relative h-[230px] xs:h-[300px] flex justify-center sm:h-[400px] md:h-[520px] lg:h-[630px] xl:h-[800px] 2xl:h-[900px] 3xl:h-screen */}
      <div className='relative h-[230px] xs:h-[300px] flex justify-center sm:h-[400px] md:h-[520px] lg:h-[630px] xl:h-[800px] 2xl:h-[900px] 3xl:h-screen '>
        <img loading="lazy" decoding="async" className='bg-black absolute top-0 left-0 h-full w-full' src={bg} alt="" />
        <img loading="lazy" decoding="async" className='absolute' src={background} alt="" />
        <img loading="lazy" decoding="async" className='absolute w-44 xs:w-52 sm:w-56 md:w-64  lg:w-80 xl:w-96 2xl:w-[500px] 3xl:w-[600px] z-10 right-0 top-0 xs:top-4 sm:top-8' src={score} alt="" />

        {/* poster */}
        <div className='absolute flex justify-center w-full h-full  items-end bottom-2 gap-1 xl:gap-2'>

          <img loading="lazy" decoding="async" property='high' className=' w-[24%] rounded-md lg:rounded-xl'  src={urlFor(backgroundData.img1)} alt="" />
          
          <div className='flex w-[13%]  flex-col gap-1'> 
            <img loading="lazy" decoding="async" property='high' className='w-[100%] rounded-md lg:rounded-xl' src={urlFor(backgroundData.img2)} alt="" />
            <img loading="lazy" decoding="async" property='high' className='w-[100%] rounded-md lg:rounded-xl' src={urlFor(backgroundData.img3)} alt="" />
          </div>

          <img loading="lazy" decoding="async" property='high'  className=' w-[25%] rounded-md lg:rounded-xl' src={urlFor(backgroundData.img4)} alt="" />
          <img loading="lazy" decoding="async" property='high' className=' w-[24%] rounded-md lg:rounded-xl ' src={urlFor(backgroundData.img5)} alt="" />

        </div>

        

      </div>
    </div>
  )
}

export default Background
