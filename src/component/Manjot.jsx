import React,{useEffect,useState} from 'react'
import bg from '../assets/2/bg.png'
import overlay from '../assets/2/overlay.png'
import line from '../assets/2/line.png'
import img from '../assets/2/img.png'
import hello from '../assets/2/helloimg.png'
import AboutPopup from './AboutPopup';

import { sanityClient } from '../lib/sanity';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(sanityClient);

function urlFor(source) {
  return builder.image(source);
}
import { usePortfolio } from '../context/PortfolioContext'

function Manjot() {

  const {data,loading,error} = usePortfolio();
  

  // const [manjot, setManjot] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");
  const [showMore, setShowMore] = useState(false);

  // useEffect(() => {
  //   sanityClient
  //     .fetch(PORTFOLIO_QUERY)
  //     // (`
  //     //   *[_type == "manjot"][0] {
  //     //     name,
  //     //     role,
  //     //     portrait,
  //     //     background,       
  //     //     shortDescription,
  //     //     paragraphs
  //     //   }
  //     // `)
  //     .then((data) => setManjot(data))
  //     .catch((err) => {
  //       console.error("Sanity About Section error:", err);
  //       setError("Unable to load the About section.");
  //     })
  //     .finally(() => setLoading(false));
  // }, []);

  // const imageSrc = (source, fallback) =>
  //   source ? urlFor(source).width(1920).auto("format").url() : fallback;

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
 const manjot= data.manjot
  return (
    <div id="about-section" className="w-full overflow-x-hidden bg-[#00000034]">
      <div className="relative min-h-screen w-full flex justify-center items-center px-4 py-10 md:px-8 lg:px-12">
        {/* Backgrounds */}
        <img
          className="absolute inset-0  w-full h-full object-cover"
          src={urlFor(manjot?.background)}
          alt=""
          loading="lazy"
          decoding="async"
          property='high'
        />
        <img
          className="absolute inset-0 bg-[#00000034] w-full h-full object-cover"
          src={overlay}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <img
          className="absolute inset-0  w-full h-full object-cover opacity-70"
          src={line}
          alt=""
          loading="lazy"
          decoding="async"
        />

        {/* Content */}
        <div className="relative z-10 w-full max-w-[90%] max-lg:flex-col-reverse *: flex flex-col lg:flex-row items-center justify-between  lg:gap-16">

          {/* Left */}
          <div className="text-white  text-center lg:text-left">
            
            <img
              className="w-24 sm:w-28 md:w-32 lg:w-36 mx-auto lg:mx-0 translate-y-10 mb-4"
              src={hello}
              alt="hello"
            />

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
              I'm {' '}
              {manjot?.name}
              {/* {manjot.name} */}
            </h1>

            <h2 className="mt-3 italic text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-gray-200">
              {manjot?.role}
            </h2>

            {/* read more */}
            <div className="text-white pt-2 max-lg:block hidden">
              <p className="text-lg">
                An accomplished Audio Production Specialist with over 7 years of
                experience in the music and film industry...
              </p>

              <AboutPopup />


            </div>
            <div className="mt-6 text-sm text-center sm:text-base md:text-lg lg:text-xl leading-relaxed text-gray-200 max-w-3xl mx-auto lg:mx-0 max-lg:hidden block">
              {manjot?.shortDescription
                .split(".")
                .filter((line) => line.trim() !== "")
                .map((line, index) => (
                  <p key={index}>
                    {line.trim()}.
                  </p>
                ))}
              {/* <p className='text-center'>
                An accomplished Audio Production Specialist with over 7 years of
                experience in the music and film industry.
              </p>

              <p className="text-center">
                Based in the Tricity area, he has worked extensively as a Film
                Composer, Music Producer, and Mix Engineer, delivering creative
                and high-quality audio productions.
              </p>

              <p className="text-center">
                His expertise spans multiple genres, blending traditional and
                modern elements to create dynamic and evocative music for
                diverse projects.
              </p>

              <p className="text-center">
                Over the years, Manjot has worked in cities like Mumbai, Jaipur,
                and Delhi, collaborating with a variety of creative professionals.
              </p>

              <p className="text-center">
                Apart from his professional work, Manjot is also a passionate
                music educator and has been actively mentoring aspiring musicians
                and sound engineers.
              </p> */}
              
            </div>
          </div>

          {/* Right */}
          <div className="">
            <div className="relative w-full max-w-[260px] sm:max-w-[340px] md:max-w-[430px] lg:max-w-[520px] xl:max-w-[620px]">
              <div className="absolute -inset-3 sm:-inset-4 md:-inset-5 rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] shadow-2xl"></div>
              <img
                src={urlFor(manjot?.portrait)}
                alt="Manjot Singh"
                className="relative w-[700px]  h-auto rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[3rem] object-cover shadow-2xl"
              />
            </div>
          </div>
          
        </div>
        
      </div>
    </div>
  )
}

export default Manjot