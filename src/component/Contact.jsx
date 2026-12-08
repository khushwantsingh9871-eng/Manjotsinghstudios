import React, { useState } from 'react';
import { useContext,useEffect} from 'react'
import UserContext from '../context/userContext.jsx'
import insta from '../assets/1/instagram.png'
import whatsapp from '../assets/1/whatsapp.png'


function Contact() {
  const {openContact,setOpenContact} = useContext(UserContext)
  
  const methods =[
    {type:'Whatsapp',logo:<i class="fa-brands fa-whatsapp text-2xl text-green-500 group-hover:scale-110 transition-transform"></i>
},
    {type:'Instagram',logo:<i class="fa-brands fa-instagram text-2xl instagram-gradient group-hover:scale-110 transition-transform"></i> }
  ]

  useEffect(() => {
  if (!openContact) return;

  const scrollY = window.scrollY;

  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollY}px`;
  document.body.style.width = '100%';

  return () => {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';

    window.scrollTo(0, scrollY);
  };
}, [openContact]);

  return (
    <div className=" text-white">
      
      

      
      

      {/* Popup Modal */}
      {openContact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm bg-black/50 p-4"
          onClick={() => setOpenContact(false)}
        >
          {/* Popup box */}
          <div
            className="relative w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-3xl bg-black/80 p-8 border border-white/20 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <div className='relative flex items-center justify-between   border-white/30'>
              

            <h2 className="  text-3xl font-semibold  max-sm:text-xl">Contact Now</h2>
            <button
                onClick={() => setOpenContact(false)}
                className=" text-2xl font-bold text-white hover:text-gray-400"
              >
                ×
              </button>
            </div>
            <div className='mt-8 px-4'>
              {methods.map(({type,logo })=>{
                return(
                  <div>

                      <div  
                        onClick={() => {
                              if (type === 'Instagram') {
                                window.open(
                                  'https://ig.me/m/manjotsinghstudios',
                                  '_blank',
                                  'noopener,noreferrer'
                                );
                              } 
                              else if (type === 'Whatsapp') {
                                const message = "Hi, I visited your website and want to know more.";
                                window.open(
                                  `https://wa.me/+918556041153?text=${encodeURIComponent(message)}`,
                                  '_blank',
                                  'noopener,noreferrer'
                                );
                              }
                            }}
                        className='flex group p-5 justify-center items-center cursor-pointer border-white/20 gap-2 hover:bg-white/5 border mb-4 rounded-2xl '>
                        {/* <img className='w-6' src={logo} alt="" /> */}
                        <div  className='group-hover:scale-100 pt-1'>{logo}</div>
                        <h2 className=' font-extralight text-white980 text-xl'>{type}</h2>
                      </div>
                </div>
                )
              })
                
              }
            </div>

            
          </div>
        </div>
      )}
    </div>
  );
}

export default Contact;