
import anmol from '../webP Static/Intero/anmol.webp'
import buzz from '../webP Static/Music/speak.webp'



import { sanityClient } from '../lib/sanity'
import  ImageUrlBuilder  from '@sanity/image-url'

const builder =  ImageUrlBuilder(sanityClient)

function urlFor(source){
  return builder.image(source)
}

import { usePortfolio } from '../context/PortfolioContext'
function Music() {

  const{data,loading,error} = usePortfolio()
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
      const music = data.music
  return (
    <div className='relative w-screen justify-center items-center h-[220px] xs:h-[300px] sm:h-[400px] md:h-[550px] lg:h-[650px] xl:h-[790px] 2xl:h-[1050px] 3xl:h-screen'>
      <img className='absolute top-0 left-0 w-full h-full bg-[#000000]' src={urlFor(music.background)} alt="" />
      <img className='absolute w-20 top-4 xs:top-8 md:top-14 xl:top-20 left-4 xs:left-6 md:left-8 lg:left-12 xl:left-16 xs:w-32 sm:w-40 lg:w-48 xl:w-64' src={anmol} alt="" />
      {/* top-32 left-28 */}
      
      {/* main div */}
      <div className=' w-full h-[200px] xs:h-[280px] sm:h-[380px] md:h-[510px] lg:h-[90%] 3xl:h-[97%] flex  justify-center  text-[#EAEAEA] items-end gap-4 '>

        {/* left */}
        <div className='relative  flex flex-col  w-[40%] md:w-[45%] h-[110px] xs:h-[140px] sm:h-[190px] md:h-[280px] lg:h-[47%]  bg-[#99999935] rounded-xl text-[100px] leading-[0.9]  font-extrabold font-sans justify-end' >
          <h1 className='px-2 lg:pl-6 text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl 3xl:text-9xl'>MUSIC </h1>
          <h1 className='px-2 lg:pl-6 pb-2 xs:pb-4 xl:pb-14 sm:pb-8 text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl 3xl:text-9xl'>PRODUCTION</h1>
          <img className='absolute bottom-8 xs:bottom-12 sm:bottom-16 md:bottom-20 lg:bottom-24 2xl:bottom-24 xl:top-12 left-20 xs:left-24 sm:left-32 md:left-44 lg:left-56 xl:left-72 2xl:left-96 3xl:left-[450px] w-12 sm:w-20 md:w-28 lg:w-44 2xl:w-60' src={buzz} alt="" />
        </div>

        {/* right */}
        <div className='relative w-[40%] md:w-[45%] h-[180px] xs:h-[240px] sm:h-[330px] md:h-[450px] lg:h-[90%] 3xl:h-[93%] bg-[#99999935] flex flex-col items-center  justify-center gap-1 md:gap-1 rounded-xl' >
          <div className='flex w-[85%] justify-between items-center'>
            <div className=' overflow-hidden w-16 xs:w-24 sm:w-32 md:w-40 lg:w-52 xl:w-64 2xl:w-80 3xl:w-96 rounded-lg '>
              <img className='w-96 scale-125  justify-center items-center ' src={urlFor(music.img1)} alt="" />

            </div>
            <div className='text-center 2xl:-translate-x-10'>
              <h1 className='text-[7px] xs:text-[10px] sm:text-[13px] md:text-[17px] lg:text-[24px] xl:text-[30px] 2xl:text-[40px]  font-mono'>COMPOSING</h1>
              <h3 className='text-[5px] xs:text-[7px] sm:text-[9px] md:text-[12px] lg:text-[14px] xl:text-[18px] 2xl:text-[24px] font-thin' >CREATING ORIGINAL <br />COMPOSTIONS <br /> TAILORED TO YOUR <br /> VISION.</h3>
            </div>
          </div>
          <div className='flex w-[85%] justify-between items-center'>
            <div className=' overflow-hidden w-16 xs:min-w-24 sm:min-w-32 md:min-w-40 lg:min-w-52 xl:min-w-64 2xl:min-w-80 3xl:w-96 rounded-lg '>
              <img className='w-96 scale-125  justify-center items-center ' src={urlFor(music.img2)} alt="" />

            </div>
            <div className='text-center translate-x-2 xs:translate-x-4 lg:translate-x-8 3xl:translate-x-16'>
              <h1 className='text-[7px] xs:text-[10px] sm:text-[13px] md:text-[17px] lg:text-[24px] xl:text-[30px] 2xl:text-[40px] font-mono'>MUSIC PROGRAMMING/<br/> ARRANGING</h1>
              <h3 className='text-[5px] xs:text-[7px] sm:text-[9px] md:text-[12px] lg:text-[14px] xl:text-[18px] 2xl:text-[24px] font-thin' >ARRANGING AND <br />PROGRAMMING MUSIC <br /> TO BRING YOUR <br /> IDEAS TO LIFE.</h3>
            </div>
          </div>
          <div className='flex w-[85%] justify-between items-center'>
            <div className=' overflow-hidden w-16 xs:w-24 sm:w-32 md:w-40 lg:w-52 xl:w-64 2xl:w-80 3xl:w-96 rounded-lg '>
              <img className='w-96 scale-125  justify-center items-center ' src={urlFor(music.img3)} alt="" />

            </div>
            <div className='text-center 2xl:-translate-x-10'>
              <h1 className='text-[7px] xs:text-[10px] sm:text-[13px] md:text-[17px] lg:text-[18px] xl:text-[30px] 2xl:text-[40px] font-mono'>MELODYNE &<br /> TUNING</h1>
              <h3 className='text-[5px] xs:text-[7px] sm:text-[9px] md:text-[12px] lg:text-[14px] xl:text-[18px] 2xl:text-[24px] font-thin' >CREATING ORIGINAL <br />COMPOSTIONS <br /> TAILORED TO YOUR <br /> VISION.</h3>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}

export default Music
