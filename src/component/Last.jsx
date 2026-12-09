
import bg from '../assets/11/bg.png'
import anmol from '../webP Static/Intero/anmol.webp'
import txt from '../webP Static/Last/txt.webp'
import img from '../assets/11/img.png'
import mail from '../webP Static/Last/mail.webp'
import insta from '../webP Static/Last/instagram.webp'
import headphone from '../webP Static/Last/headphone.webp'
import piano from '../webP Static/Last/keyboard.webp'


import { sanityClient } from '../lib/sanity'
import  ImageUrlBuilder  from '@sanity/image-url'

const builder =  ImageUrlBuilder(sanityClient)

function urlFor(source){
  return builder.image(source)
}

import { usePortfolio } from '../context/PortfolioContext'

const contact=[
    {label:'@manjotsinghstudios',logo:insta},
    {label:'productionsanmol@gmail.com',logo:mail},
    // {label:'+85560-41153',logo:call},
  ]
function Last(){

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
        const last = data.last


  return (
    <div className='overflow-hidden text-white'>
        <div className='relative w-screen   h-[220px] xs:h-[300px] sm:h-[400px] md:h-[520px] lg:h-[620px] xl:h-[750px] 2xl:h-[900px] 3xl:h-screen'>

        {/* bg */}
          <img className='absolute w-full h-full top-0 left-0' src={urlFor(last.backgroundImg)} alt="" />
          <img className='absolute z-10 top-[5%] right-[3%] w-[20%]' src={anmol} alt="" />
          <img className='absolute w-[40%] top-1/2 -translate-y-1/2 left-1/3 pb-10 -translate-x-1/2' src={txt} alt="" />
          {/* <img className='absolute w-8 z-10  xs:w-12  sm:w-16 md:w-20 lg:w-24 bottom-4 xl:bottom-8 right-4 xl:right-8' src={piano} alt="" /> */}
          {/* <img className='absolute w-8 z-10 xs:w-10 md:w-16 lg:w-20 top-8 xs:top-12 sm:top-16 lg:top-20 xl:top-28 2xl:top-32 right-24 xs:right-32 sm:right-44 md:right-52 lg:right-72 xl:right-96 2xl:right-[430px]' src={headphone} alt="" /> */}
          
          <div className='relative flex justify-between h-full p-[4%] ' >
            
            {/* left */}
            <div className='w-[50%]  flex flex-col justify-between '>
              <h1 className='text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold tracking-tighter leading-[0.9]'>CONTACT <br /> ME</h1>
              <div className=''>
                {contact.map((data)=>{
                    return(
                      <div className='flex justify-start gap-1  items-center text-white'>
                        <img decoding="async" property='high' className='w-4 h-4 xs:h-6 xs:w-6 lg:w-8 lg:h-8 xl:h-10 xl:w-10' src={data.logo} alt="" />
                        <h2 className='font-thin mb-1  sm:mb-2 border  p-1 xl:p-2 xl:px-4  border-white/20 rounded-full text-[4px] xs:text-xs sm:text-sm md:text-base lg:text-lg xl:text-2xl'>{data.label}</h2>
                    </div>
                    )
                })
                }
              </div>
            </div>
 
            {/* right */}
            <div className='w-[60%] md:w-[70%] lg:w-[50%] xl:w-[50%] h-full '>
                <img decoding="async" property='high' className='  ' src={urlFor(last.img)} alt="" />
                <img decoding="async" property='high' className='absolute w-8 z-10  xs:w-12  sm:w-16 md:w-20 lg:w-24 bottom-4 xl:bottom-10 right-4 xl:right-12' src={piano} alt="" />
                <img decoding="async" property='high' className='absolute w-8 z-10 xs:w-10 md:w-16 lg:w-20 top-8 xs:top-12 sm:top-16 lg:top-20 xl:top-28 2xl:top-32 right-24 xs:right-32 sm:right-44 md:right-52 lg:right-72 xl:right-96 2xl:right-[430px]' src={headphone} alt="" />

            </div>
            




          </div>
          
      </div>
    </div>
  )
}

export default Last
