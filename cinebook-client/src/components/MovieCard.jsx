// // // components/MovieCard.jsx
// import { Link } from 'react-router-dom'

// const MovieCard = ({ movie, user }) => {
//   const now = new Date();
//   const start = new Date(movie.startDate);
//   const end = new Date(movie.endDate);

//   const isActive = now >= start && now <= end;
//   const fallbackImage = "/default-poster.jpg";

//   return (
//     <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
//       <div className="relative">
//         <img
//           src={`https://localhost:7289${movie.posterImageUrl}`}
//           alt={movie.title}
//           className="w-full h-64 object-cover"
//           onError={(e) => {
//             e.target.onerror = null;
//             e.target.src = fallbackImage;
//           }}
//         />
//         {!isActive && (
//           <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
//             <span className="text-white text-xl font-bold">Coming Soon</span>
//           </div>
//         )}
//       </div>
//       <div className="p-4">
//         <h3 className="text-lg font-semibold mb-2 truncate">{movie.title}</h3>
//         <p className="text-gray-400 text-sm mb-2">{movie.genre}</p>
//         <p className="text-gray-300 text-sm mb-4 line-clamp-2">{movie.description}</p>
//         <div className="flex justify-between items-center">
//           <span className="text-yellow-500 font-medium">{movie.durationMinutes} min</span>
//           <span className="text-gray-400 text-sm">
//             {new Date(movie.startDate).toLocaleDateString()} - {new Date(movie.endDate).toLocaleDateString()}
//           </span>
//         </div>
        
//         {isActive ? (
//           user ? (
//             <Link 
//               to={`/booking/${movie.id}`} 
//               className="mt-4 block w-full bg-yellow-500 hover:bg-yellow-600 text-center text-white py-2 rounded font-medium transition-colors"
//             >
//               Book Now
//             </Link>
//           ) : (
//             <Link 
//               to="/login" 
//               className="mt-4 block w-full bg-yellow-500 hover:bg-yellow-600 text-center text-white py-2 rounded font-medium transition-colors"
//             >
//               Book Now
//             </Link>
//           )
//         ) : (
//           <button 
//             disabled 
//             className="mt-4 w-full bg-gray-600 text-gray-400 py-2 rounded cursor-not-allowed"
//           >
//             Coming Soon
//           </button>
//         )}
//       </div>
//     </div>
//   )
// }

// export default MovieCard

import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const now = new Date();
  const start = new Date(movie.startDate);
  const end = new Date(movie.endDate);

  const isActive = now >= start && now <= end;
  const fallbackImage = "/default-poster.jpg";

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <img
        src={`https://localhost:7289${movie.posterImageUrl}`}
        alt={movie.title}
        className="w-full h-64 object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src = fallbackImage; }}
      />
      <div className="p-4 text-white">
        <h3 className="text-lg font-semibold mb-1">{movie.title}</h3>
        <p className="text-gray-400 text-sm mb-1">{movie.genre}</p>
        <p className="text-gray-300 text-sm mb-2">{movie.description}</p>
        <p className="text-gray-400 text-xs">
          {new Date(movie.startDate).toLocaleDateString()} - {new Date(movie.endDate).toLocaleDateString()}
        </p>

        {isActive ? (
          <Link 
            to={`/book/${movie.id}`}
            className="mt-3 block w-full bg-yellow-500 hover:bg-yellow-600 text-center py-2 rounded text-black font-medium"
          >
            Book Now
          </Link>
        ) : (
          <button disabled className="mt-3 w-full bg-gray-600 text-gray-400 py-2 rounded cursor-not-allowed">
            Coming Soon
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
