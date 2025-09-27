// // src/pages/Home.jsx
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { moviesAPI } from "../services/api";

// export default function Home() {
//   const [movies, setMovies] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchMovies = async () => {
//       try {
//         const allMovies = await moviesAPI.getAll();
//         setMovies(allMovies);
//       } catch (err) {
//         console.error(err);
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

//   const now = new Date();

//   const nowShowing = movies.filter(
//     (m) => new Date(m.startDate) <= now && new Date(m.endDate) >= now
//   );
//   const upcoming = movies.filter((m) => new Date(m.startDate) > now);

//   const renderMovieSlider = (list) => (
//     <div className="flex overflow-x-auto space-x-4 py-4">
//       {list.map((m) => (
//         <div key={m.id} className="flex-shrink-0 w-48">
//           <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
//             <img
//               src={`https://localhost:7289${m.posterImageUrl}`}
//               alt={m.title}
//               className="w-full h-64 object-cover"
//             />
//             <button
//               onClick={() => handleBook(m.id)}
//               className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 mt-2 rounded"
//             >
//               Book Now
//             </button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <h2 className="text-2xl font-bold mb-2">Now Showing</h2>
//       {renderMovieSlider(nowShowing)}

//       <h2 className="text-2xl font-bold mt-6 mb-2">Upcoming Movies</h2>
//       {renderMovieSlider(upcoming)}
//     </div>
//   );
// }
// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { moviesAPI } from "../services/api";
import Slider from "react-slick";

// Import slick styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const allMovies = await moviesAPI.getAll();
        setMovies(allMovies);
      } catch (err) {
        console.error(err);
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

  const now = new Date();

  const nowShowing = movies.filter(
    (m) => new Date(m.startDate) <= now && new Date(m.endDate) >= now
  );
  const upcoming = movies.filter((m) => new Date(m.startDate) > now);

  // Slider settings
  const sliderSettings = {
    dots: true,
    infinite: nowShowing.length > 4 || upcoming.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  const renderMovieSlider = (list) => (
    <Slider {...sliderSettings}>
      {list.map((m) => (
        <div key={m.id} className="p-2">
          <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
            <img
              src={`https://localhost:7289${m.posterImageUrl}`}
              alt={m.title}
              className="w-full h-64 object-cover"
            />
            <button
              onClick={() => handleBook(m.id)}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 mt-2 rounded"
            >
              Book Now
            </button>
          </div>
        </div>
      ))}
    </Slider>
  );

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4 text-black">Now Showing</h2>
      {nowShowing.length > 0 ? (
        renderMovieSlider(nowShowing)
      ) : (
        <p>No movies currently showing.</p>
      )}

      <h2 className="text-2xl font-bold mt-8 mb-4 text-black">Upcoming Movies</h2>
      {upcoming.length > 0 ? (
        renderMovieSlider(upcoming)
      ) : (
        <p>No upcoming movies.</p>
      )}
    </div>
  );
}
