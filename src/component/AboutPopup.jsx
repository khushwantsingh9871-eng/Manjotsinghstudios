import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext'

function AboutPopup() {
  const [open, setOpen] = useState(false);

  const {data,loading,error} = usePortfolio()
    
        const manjot = data.manjot

  return (
    <div className="text-white">
      
      

      {/* Read More Button */}
      <button
        onClick={() => setOpen(true)}
        
        className="mt-4 px-5 py-2 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
      >
        Read More
      </button>

      {/* Popup Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50  flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpen(false)}
        >
          {/* Popup box */}
          <div
            className="popup-scrollbar relative w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-3xl bg-[#00000056] p-6 border text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <div className='relative flex items-center justify-between  border-b pb-2 mb-2 border-white/30'>
              

            <h2 className="  text-3xl font-bold  max-sm:text-xl">About Manjot Singh</h2>
            <button
                onClick={() => setOpen(false)}
                className=" text-2xl font-bold text-white hover:text-gray-400"
              >
                ×
              </button>
            </div>

            <div className=" py-2 text-base leading-relaxed">
              {manjot?.shortDescription
                .split(".")
                .filter((line) => line.trim() !== "")
                .map((line, index) => (
                  <p key={index}>
                    {line.trim()}.
                  </p>
                ))}
              {/* <p>
                An accomplished Audio Production Specialist with over 7 years of
                experience in the music and film industry. Based in the Tricity
                area, he has worked extensively as a Film Composer, Music
                Producer, and Mix Engineer.
              </p>

              <p>
                His expertise spans multiple genres, blending traditional and
                modern elements to create dynamic and evocative music for diverse
                projects.
              </p>

              <p>
                Over the years, Manjot has collaborated with creative
                professionals in Mumbai, Jaipur, and Delhi, enriching his
                artistic vision and earning recognition for bringing stories to
                life through music.
              </p>

              <p>
                Apart from professional work, he is also a passionate music
                educator who mentors aspiring musicians and sound engineers with
                practical industry-focused training.
              </p> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AboutPopup;
