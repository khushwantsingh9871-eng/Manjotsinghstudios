import React,{useContext,useEffect,useState} from 'react'
import img2 from '../webP Static/Intero/topP.webp'
import arow from '../webP Static/Intero/arowright.webp'
import overlayarow from '../webP Static/Intero/element.webp'
import anmol from '../webP Static/Intero/anmol.webp'
import insta from '../webP Static/Intero/instagram.webp'
import up from '../assets/1/up.png'
import Contact from './Contact'

import UserContext from '../context/userContext'

import { usePortfolio } from '../context/PortfolioContext'

import { sanityClient } from '../lib/sanity';
import imageUrlBuilder from '@sanity/image-url';

// link to image 
const builder = imageUrlBuilder(sanityClient);
function urlFor(source) {
  return builder.image(source);
}


function Intero() {
  // const{datai} = useContext(DataContext)
  const {setOpenContact} = useContext(UserContext)
  // const [settings, setSettings] = useState(null);

  const {data,loading,error} = usePortfolio()

  // const [error, setError] = useState('');
  // const [loading, setLoading] = useState(true);




// useEffect(() => {
//   sanityClient
//     .fetch(`
//       *[_type == "siteSettings"][0] {
//         pageName,   
//         backgroundImage 
//       }
//     `)
//     .then(setSettings)
//     .catch((err) => setError(err.message))
//     .finally(() => setLoading(false));
// }, []);

if (loading) return <p>Loading website...</p>;
if (error) return <p>Sanity error: {error}</p>;

const imageSrc = (source, fallback) =>
  source
    ? urlFor(source).width(1920).auto("format").url()
    : fallback;

const siteSettings = data.siteSettings

  return (
    <div id='intero' className="overflow-hidden  w-full relative ">
      <Contact/>
      <button onClick={()=>{
                            return document.getElementById('intero')?.scrollIntoView({
                              behavior: 'smooth'
                            })}}
           className='fixed z-30 bottom-4 right-4'><img className='w-12 border bg-black/50 rounded-full p-1 animate-pulse ' src={up} alt="" /></button>
      <div className="relative flex h lg:min-h-screen md:min-h-[95vh] h-[100vh] w-full items-center justify-center bg-cover bg-center">

        {/* Background layers */}
        <img
          className="absolute top-0 left-0 h-full  w-full object-cover"
          // src={urlFor(projects[0].coverImage)}
          src={urlFor(siteSettings.backgroundImage)}
          // src={img}
          alt=""
          
          fetchPriority="high"
        />

        <img
          className="absolute top-0 bg-[#00000034] left-0 h-full w-full object-cover"
          src={img2}
          alt=""
          
        />

        <img
          className="absolute top-0 left-0 bg-[#00000034] h-full w-full object-cover max-lg:hidden  "
          src={overlayarow}
          alt=""
        />
        <div className='absolute top-0 w-full bg-[#00000065] flex justify-between lg:hidden items-center 
                
                py-2 px-4'>
          
          <img className='w-6 hover:bg-[#000000] hover:rounded-md' src={insta} alt="" />
          <img
              className="                
                w-48
                pt-2
                                              
              "
              src={anmol}
              alt=""
            />
        </div>
        {/* Main content */}
        <div className="
          relative
          flex
          min-h-screen
          w-[92%]
          flex-col
          justify-center
          py-28

          md:w-[90%]

          lg:flex-row
          lg:items-center
          lg:justify-between
          lg:py-0
        ">
          
          {/* Left section */}
          <div className="
            relative
            flex
            hidden
            w-full
            flex-1
            flex-col
            justify-center
            lg:block
            lg:min-h-[600px]
          ">

            {/* Production */}
            <h1 className="
              absolute
              left-0
              top-[0px]
              text-[48px]
              leading-none
              font-semibold
              italic
              text-white
              hidden
              lg:block
              sm:text-[65px]
              md:text-[90px]
              lg:top-[120px]
              lg:text-[120px]
              xl:text-[150px]
              2xl:text-[175px]
            ">
              {/* {projects[0]?.title} */}
              Production
            </h1>

            {/* Portfolio */}
            <div className="
              absolute
              left-0
              top-[145px]
              flex
              items-center
              gap-3
              hidden
              lg:block
              lg:flex
              sm:top-[180px]
              sm:gap-5

              md:top-[220px]
              md:left-[30px]
              md:gap-7

              lg:top-[260px]
              lg:left-[80px]

              xl:left-[120px]
              xl:gap-10
              xl:top-[280px]
            ">
              <img
                className="
                  h-10
                  w-10
                  object-contain

                  sm:h-14
                  sm:w-14

                  md:h-16
                  md:w-16

                  lg:h-20
                  lg:w-20

                  xl:h-24
                  xl:w-24
                "
                src={arow}
                alt=""
              />

              <h1 className="
                whitespace-nowrap
                font-serif
                text-[45px]
                leading-none
                text-white

                sm:text-[60px]
                md:text-[80px]
                lg:text-[105px]
                xl:text-[130px]
                2xl:text-[150px]
              ">
                Portfolio
              </h1>
            </div>

            {/* Person */}
            <img
              className="
                

                lg:left-[30%]
                lg:w-[250px]
                lg:translate-x-0

                xl:w-[280px]
              "
              src={anmol}
              alt=""
            />
          </div>

          {/* Right navigation */}
          <div className="
            z-10
            flex
            w-full
            flex-col
            items-center
            gap-3
            max-lg:translate-y-8
            sm:gap-4
            
            
            md:gap-5

            lg:w-[280px]
            lg:items-end
            lg:gap-12
            lg:pr-4

            xl:w-[300px]
            xl:pr-8
          ">
            <img
              className="
                hidden
                bottom-0
                bg-[#00000065]
                px-64
                
                w-[830px]
                lg:hidden
                object-contain
                
                
                
              "
              src={anmol}
              alt=""
            />
            {['About', 'Services', 'Projects', 'Coaching', 'Contact'].map((item,index) => (
              <button 
                key={item}   
                
                onClick={() =>{
                  


                  if (item === 'About'){
                   return document.getElementById('about-section')?.scrollIntoView({
                    behavior: 'smooth'
                  })}
                  else if(item === 'Services'){
                   return document.getElementById('parts')?.scrollIntoView({
                    behavior: 'smooth'
                  })}
                  else if(item === 'Projects'){
                   return document.getElementById('project')?.scrollIntoView({
                    behavior: 'smooth'
                  })}
                  else if(item === 'Coaching'){
                   return document.getElementById('coaching')?.scrollIntoView({
                    behavior: 'smooth'
                  })}
                  else if(item === 'Contact'){
                   setOpenContact(true)
                  }
                  

                  
                  
                  

                  
                }}
                className="
                  w-full
                  max-w-[260px]
                  rounded-3xl
                  border-2
                  border-white
                  bg-[#00000087]
                  px-5
                  py-2
                  text-center
                  text-base
                  text-white
                  transition
                  duration-300
                  hover:bg-white
                  hover:text-black
                
                  sm:text-lg

                  md:py-2.5
                  md:text-xl
                "
              >
                {item}
              </button>
            ))}

            <p className="
              mt-2
              w-full
              max-w-[260px]
              rounded-2xl
              bg-[#0000005b]
              px-5
              py-2
              text-center
              text-sm
              text-white

              sm:text-base

              md:text-lg
            ">
              @manjotsinghstudios
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Intero