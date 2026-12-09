export const PORTFOLIO_QUERY = `{
  "siteSettings": *[_type == "siteSettings"][0],
  "manjot": *[_type == "manjot"][0]  
         {
          name,
          role,
          portrait,
          background,       
          shortDescription,
          paragraphs
        },
  "parts": *[_type == "parts"][0]{
          Film,
          Music,
          Mixing,
          background
        },
  "Films": *[_type == "Films"][0]{
          img,
          
        },
  "music": *[_type == "music"][0]{
          img1,
          img2,
          img3,
          background
        },
  "mixing": *[_type == "mixing"][0]{
          img
        },
  "background": *[_type == "background"][0]{
          img1,
          img2,
          img3,
          img4,
          img5
        },
  "audio": *[_type == "audio"][0]{
          img1,
          img2,
          img3,
          img4,
          img5,
          img6,
          img7,
          img8,
          img9,
          img10,
          img11
        },
  "projects": *[_type == "projects"][0]{
          img1,
          img2,
          img3,
        },  
  "coaching": *[_type == "coaching"][0]{
          img1,
          img2,
          description
        },            
  "last": *[_type == "last"][0]{
          img,
          backgroundImg,
          
        },         


      

}`;

//   "films": *[_type == "filmProject"],
//   "services": *[_type == "service"],
//   "testimonials": *[_type == "testimonial"],
//   "contact": *[_type == "contactSection"][0],
//   "gallery": *[_type == "galleryImage"],
//   "team": *[_type == "teamMember"],
//   "courses": *[_type == "course"],
//   "settings": *[_type == "siteSettings"][0]
