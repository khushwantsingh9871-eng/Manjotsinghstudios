// import { useEffect, useState } from 'react';
// import { sanityClient } from '../lib/sanity';

// export default function SanityTest() {
//   const [projects, setProjects] = useState([]);
//   const [error, setError] = useState('');

  
//   useEffect(() => {
//     sanityClient
//       .fetch('*[_type == "musicProject"]{_id, title}')
//       .then(setProjects)
//       .catch((err) => setError(err.message));
//   }, []);

//   if (error) return <p>Sanity error: {error}</p>;

//   return (
//     <div>
//       <h2>Music Projects from Sanity</h2>

//       {projects.map((project) => (
//         <p key={project._id}>{project.tittle}</p>
//       ))}
//     </div>
//   );
// }

import { useEffect, useState } from 'react';
import { sanityClient } from '../lib/sanity';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(sanityClient);

function urlFor(source) {
  return builder.image(source);
}

export default function SanityTest() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(`
        *[_type == "musicProject"] | order(_createdAt desc) {
          _id,
          title,
          description,
          coverImage,
          spotifyUrl,
          youtubeUrl,
          releaseDate
        }
      `)
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p>Sanity error: {error}</p>;

  return (
    <section className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Music Projects
      </h1>

      {projects.length === 0 && (
        <p>No published music projects yet.</p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project._id}
            className="overflow-hidden rounded-xl border border-gray-200"
          >
            {project.coverImage && (
              <img
                src={urlFor(project.coverImage)
                  .width(700)
                  .height(500)
                  .fit('crop')
                  .url()}
                alt={project.title}
                className="h-56 w-full object-cover"
              />
            )}

            <div className="space-y-3 p-4">
              <h2 className="text-xl font-semibold">
                {project.title}
              </h2>

              {project.description && (
                <p className="text-gray-600">
                  {project.description}
                </p>
              )}

              {project.releaseDate && (
                <p className="text-sm text-gray-500">
                  Release date: {project.releaseDate}
                </p>
              )}

              <div className="flex flex-wrap gap-4">
                {project.spotifyUrl && (
                  <a
                    href={project.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-700 underline"
                  >
                    Spotify
                  </a>
                )}

                {project.youtubeUrl && (
                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 underline"
                  >
                    YouTube
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
