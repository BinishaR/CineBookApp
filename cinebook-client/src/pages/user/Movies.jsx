
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { moviesAPI } from "../../services/api";
// import Slider from "react-slick";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// export default function Movies() {
//   const [movies, setMovies] = useState({ nowShowing: [], upcoming: [] });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchMovies = async () => {
//       try {
//         const allMovies = await moviesAPI.getAll();
//         const now = new Date();

//         // Separate into Now Showing and Upcoming
//         const nowShowing = allMovies.filter(
//           (m) => new Date(m.startDate) <= now && new Date(m.endDate) >= now
//         );
//         const upcoming = allMovies.filter(
//           (m) => new Date(m.startDate) > now
//         );

//         // Include fallback if some movies do not match (so nothing disappears)
//         const fallbackNowShowing = nowShowing.length ? nowShowing : [];
//         const fallbackUpcoming = upcoming.length ? upcoming : [];

//         setMovies({
//           nowShowing: fallbackNowShowing,
//           upcoming: fallbackUpcoming,
//         });
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load movies.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchMovies();
//   }, []);

//   const handleBook = (movieId) => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//       return;
//     }
//     navigate(`/select-showtime/${movieId}`);
//   };

//   const sliderSettings = {
//     dots: true,
//     infinite: movies.nowShowing.length > 4 || movies.upcoming.length > 4,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 480, settings: { slidesToShow: 1 } },
//     ],
//   };

//   if (loading) return <p className="text-center mt-10">Loading...</p>;
//   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Movies</h1>

//       {/* Now Showing */}
//       <h2 className="text-2xl font-semibold mb-4 text-white">Now Showing</h2>
//       {movies.nowShowing.length > 0 ? (
//         <Slider {...sliderSettings}>
//           {movies.nowShowing.map((m) => (
//             <div key={m.id} className="p-2">
//               <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
//                 <img
//                   src={`https://localhost:7289${m.posterImageUrl}`}
//                   alt={m.title}
//                   className="w-full h-64 object-cover"
//                 />
//                 <div className="p-2">
//                   <h3 className="text-lg font-semibold text-white">{m.title}</h3>
//                   <button
//                     onClick={() => handleBook(m.id)}
//                     className="mt-2 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-1 px-3 rounded"
//                   >
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       ) : (
//         <p className="text-gray-400">No movies currently showing.</p>
//       )}

//       {/* Upcoming */}
//       <h2 className="text-2xl font-semibold mt-8 mb-4 text-white">Upcoming</h2>
//       {movies.upcoming.length > 0 ? (
//         <Slider {...sliderSettings}>
//           {movies.upcoming.map((m) => (
//             <div key={m.id} className="p-2">
//               <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
//                 <img
//                   src={`https://localhost:7289${m.posterImageUrl}`}
//                   alt={m.title}
//                   className="w-full h-64 object-cover"
//                 />
//                 <div className="p-2">
//                   <h3 className="text-lg font-semibold text-white">{m.title}</h3>
//                   <button
//                     onClick={() => handleBook(m.id)}
//                     className="mt-2 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-1 px-3 rounded"
//                   >
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </Slider>
//       ) : (
//         <p className="text-gray-400">No upcoming movies.</p>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { moviesAPI } from "../../services/api";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Movies() {
  const [movies, setMovies] = useState({ nowShowing: [], upcoming: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const allMovies = await moviesAPI.getAll();
        const now = new Date();

        // Separate into Now Showing and Upcoming
        const nowShowing = allMovies.filter(
          (m) => new Date(m.startDate) <= now && new Date(m.endDate) >= now
        );
        const upcoming = allMovies.filter(
          (m) => new Date(m.startDate) > now
        );

        // Include fallback if some movies do not match (so nothing disappears)
        const fallbackNowShowing = nowShowing.length ? nowShowing : [];
        const fallbackUpcoming = upcoming.length ? upcoming : [];

        setMovies({
          nowShowing: fallbackNowShowing,
          upcoming: fallbackUpcoming,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load movies.");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleBook = (movieId) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    navigate(`/select-showtime/${movieId}`);
  };

  const sliderSettings = {
    dots: true,
    infinite: movies.nowShowing.length > 4 || movies.upcoming.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Movies</h1>

      {/* Now Showing */}
      <h2 className="text-2xl font-bold mb-4 text-black">Now Showing</h2>
      {movies.nowShowing.length > 0 ? (
        <Slider {...sliderSettings}>
          {movies.nowShowing.map((m) => (
            <div key={m.id} className="p-2">
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={`https://localhost:7289${m.posterImageUrl}`}
                  alt={m.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-2">
                  <h3 className="text-lg font-semibold text-white">{m.title}</h3>
                  <button
                    onClick={() => handleBook(m.id)}
                    className="mt-2 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-1 px-3 rounded"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-gray-400">No movies currently showing.</p>
      )}

      {/* Upcoming */}
      <h2 className="text-2xl font-bold mt-8 mb-4 text-black">Upcoming</h2>
      {movies.upcoming.length > 0 ? (
        <Slider {...sliderSettings}>
          {movies.upcoming.map((m) => (
            <div key={m.id} className="p-2">
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={`https://localhost:7289${m.posterImageUrl}`}
                  alt={m.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-2">
                  <h3 className="text-lg font-semibold text-white">{m.title}</h3>
                  <button
                    onClick={() => handleBook(m.id)}
                    className="mt-2 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-1 px-3 rounded"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-gray-400">No upcoming movies.</p>
      )}
    </div>
  );
}
