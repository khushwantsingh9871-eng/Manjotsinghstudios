
import bg from '../avif/Projects/overlay.avif'
import portfoli from '../avif/Projects/portfoli.avif'
import project from '../avif/Projects/project.avif'


// import { sanityClient } from '../lib/sanity'
// import  ImageUrlBuilder  from '@sanity/image-url'

// const builder =  ImageUrlBuilder(sanityClient)

// function urlFor(source){
//   return builder.image(source).auto('format').quality(20).url();
// }
import { urlFor } from '../lib/sanity'

import { usePortfolio } from '../context/PortfolioContext'


function Project() {

  const {data} = usePortfolio()
     
          const projects = data.projects

  return (
    <div id='project' className='overflow-hidden'>
      
      <div className=' relative flex justify-center h-[250px] xs:h-[300px] sm:h-[400px] md:h-[550px] lg:h-[650px] xl:h-[750px] 2xl:h-screen '>

        <img loading="lazy" decoding="async" className='absolute bg-black top-0 left-0 w-full h-full' src={bg} alt="" />
        <img loading="lazy" decoding="async" className='absolute top-0 left-0 w-full h-full' src={portfoli} alt="" />
        <img loading="lazy" decoding="async" className='absolute  w-[23%] top-0 xs:top-4 right-6 ' src={project} alt="" />

        {/* poster */}
        <div className='absolute  flex w-[90%]  h-[55%]  justify-center bottom-2 '>
            <img loading="lazy" decoding="async" property='high' className='rounded-md' src={urlFor(projects.img1)} alt="" />
            <img loading="lazy" decoding="async" property='high' className='rounded-md ' src={urlFor(projects.img2)} alt="" />
            <img loading="lazy" decoding="async" property='high' className='rounded-md' src={urlFor(projects.img3)} alt="" />
        </div>
        
      </div>

    </div>
  )
}

export default Project
