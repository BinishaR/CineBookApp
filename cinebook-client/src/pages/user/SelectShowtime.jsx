// // src/pages/user/SelectShowtime.jsx
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { showtimesAPI, theatersAPI } from "../../services/api";

// export default function SelectShowtime() {
//   const { movieId } = useParams();
//   const navigate = useNavigate();
//   const [showtimes, setShowtimes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchShowtimes = async () => {
//       try {
//         const allShowtimes = await showtimesAPI.getAll();
//         const movieShowtimes = allShowtimes.filter(
//           (st) => st.movieId === parseInt(movieId)
//         );

//         if (movieShowtimes.length === 0) {
//           setError("No showtimes available for this movie.");
//           setLoading(false);
//           return;
//         }

//         const theaterList = await theatersAPI.getAll();

//         const showtimesWithTheaters = movieShowtimes.map((st) => {
//           const theater = theaterList.find((t) => t.id === st.theaterId);
//           return {
//             ...st,
//             theaterName: theater ? theater.name : "Unknown Theater",
//           };
//         });

//         setShowtimes(showtimesWithTheaters);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load showtimes.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchShowtimes();
//   }, [movieId]);

//   const handleSelect = (showtimeId) => {
//     navigate(`/book-seats/${showtimeId}`);
//   };

//   if (loading) return <p className="text-center mt-10">Loading showtimes...</p>;
//   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Select Showtime</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {showtimes.map((st) => (
//           <div
//             key={st.id}
//             className="bg-gray-800 p-4 rounded-lg cursor-pointer hover:bg-gray-700"
//             onClick={() => handleSelect(st.id)}
//           >
//             <p className="text-white font-semibold">
//               Theater: {st.theaterName}
//             </p>
//             <p className="text-gray-400">
//               Start Time: {new Date(st.startTime).toLocaleString()}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
// src/pages/user/SelectShowtime.jsx
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { showtimesAPI, theatersAPI } from "../../services/api";

// export default function SelectShowtime() {
//   const { movieId } = useParams();
//   const navigate = useNavigate();
//   const [showtimes, setShowtimes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchShowtimes = async () => {
//       try {
//         // Get all showtimes
//         const allShowtimes = await showtimesAPI.getAll();
//         // Filter only showtimes for the selected movie
//         const movieShowtimes = allShowtimes.filter(
//           (st) => st.movieId === parseInt(movieId)
//         );

//         if (movieShowtimes.length === 0) {
//           setError("No showtimes available for this movie.");
//           setLoading(false);
//           return;
//         }

//         // Get theater details
//         const theaterList = await theatersAPI.getAll();

//         // Merge showtime with theater info
//         const showtimesWithTheaters = movieShowtimes.map((st) => {
//           const theater = theaterList.find((t) => t.id === st.theaterId);
//           return {
//             ...st,
//             theaterName: theater ? theater.name : "Unknown Theater",
//             rows: theater?.rows || 0,
//             seatsPerRow: theater?.seatsPerRow || 0,
//           };
//         });

//         setShowtimes(showtimesWithTheaters);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load showtimes.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchShowtimes();
//   }, [movieId]);

//   const handleSelect = (showtimeId) => {
//     // Navigate to BookSeats page for selected showtime
//     navigate(`/book-seats/${showtimeId}`);
//   };

//   if (loading) return <p className="text-center mt-10">Loading showtimes...</p>;
//   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Select Showtime</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {showtimes.map((st) => (
//           <div
//             key={st.id}
//             className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col justify-between"
//           >
//             <div>
//               <p className="text-white font-semibold mb-1">
//                 Theater: {st.theaterName}
//               </p>
//               <p className="text-gray-400 mb-1">
//                 Start Time: {new Date(st.startTime).toLocaleString()}
//               </p>
//               <p className="text-gray-400">
//                 Capacity: {st.rows} rows × {st.seatsPerRow} seats
//               </p>
//             </div>
//             <button
//               onClick={() => handleSelect(st.id)}
//               className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded font-medium"
//             >
//               Select
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
// src/pages/user/SelectShowTimes.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { showtimesAPI } from "../../services/api";

export default function SelectShowTimes() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadShowtimes = async () => {
      try {
        const allShowtimes = await showtimesAPI.getAll();
        // filter only those belonging to this movie
        const filtered = allShowtimes.filter(
          (s) => s.movieId === parseInt(movieId)
        );
        setShowtimes(filtered);
      } catch (err) {
        console.error(err);
        setError("Failed to load showtimes");
      } finally {
        setLoading(false);
      }
    };
    loadShowtimes();
  }, [movieId]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Select ShowTime</h1>

      {showtimes.length === 0 ? (
        <p className="text-center">No showtimes available</p>
      ) : (
        <div className="grid gap-4">
          {showtimes.map((st) => (
            <div
              key={st.id}
              className="p-4 bg-gray-800 rounded-lg flex justify-between items-center"
            >
              <div>
                <p className="text-white font-semibold">{st.movieTitle}</p>
                <p className="text-gray-400">{st.theaterName}</p>
                <p className="text-gray-400">
                  {new Date(st.startTime).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => navigate(`/book-seats/${st.id}`)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

