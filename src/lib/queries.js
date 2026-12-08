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
          Mixing
        },
  "Films": *[_type == "Films"][0]{
          bubbleImg
  },

      

}`;

//   "music": *[_type == "musicProject"],
//   "films": *[_type == "filmProject"],
//   "services": *[_type == "service"],
//   "testimonials": *[_type == "testimonial"],
//   "contact": *[_type == "contactSection"][0],
//   "gallery": *[_type == "galleryImage"],
//   "team": *[_type == "teamMember"],
//   "courses": *[_type == "course"],
//   "settings": *[_type == "siteSettings"][0]
