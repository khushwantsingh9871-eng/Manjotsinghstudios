// import { sanityClient } from '../lib/sanity';
// import imageUrlBuilder from '@sanity/image-url';

// const builder = imageUrlBuilder(sanityClient);

// function Url(source) {
//   return builder.image(source);
// }

// export default Url

import { sanityClient } from '../lib/sanity';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source) {
  return builder.image(source);
}

