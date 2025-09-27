// // // src/pages/user/BookSeats.jsx
// // import { useState, useEffect } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import { showtimesAPI, theatersAPI, bookingsAPI } from "../../services/api";

// // export default function BookSeats() {
// //   const { showtimeId } = useParams();
// //   const navigate = useNavigate();

// //   const [showtime, setShowtime] = useState(null);
// //   const [theater, setTheater] = useState(null);
// //   const [seats, setSeats] = useState([]);
// //   const [selectedSeats, setSelectedSeats] = useState([]);
// //   const [bookedSeats, setBookedSeats] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   useEffect(() => {
// //     const loadData = async () => {
// //       try {
// //         // 1. Get all showtimes and find the selected one
// //         const allShowtimes = await showtimesAPI.getAll();
// //         const st = allShowtimes.find((s) => s.id === parseInt(showtimeId));
// //         if (!st) {
// //           setError("Showtime not found");
// //           setLoading(false);
// //           return;
// //         }
// //         setShowtime(st);

// //         // 2. Get theater details
// //         const th = await theatersAPI.getById(st.theaterId);
// //         if (!th) {
// //           setError("Theater not found");
// //           setLoading(false);
// //           return;
// //         }
// //         setTheater(th);

// //         // 3. Get already booked seats
// //         let booked = [];
// //         try {
// //           const bookedSeatsData = await bookingsAPI.getBookedSeats(st.id);
// //           booked = bookedSeatsData.flatMap(b => b.seatNumbers); // assume backend returns seat numbers array
// //         } catch (err) {
// //           console.warn("No booked seats data available yet.");
// //         }
// //         setBookedSeats(booked);

// //         // 4. Generate seat layout
// //         const generatedSeats = [];
// //         for (let row = 0; row < th.rows; row++) {
// //           for (let num = 1; num <= th.seatsPerRow; num++) {
// //             const seatNumber = row * th.seatsPerRow + num; // numeric seat numbers
// //             generatedSeats.push({
// //               id: seatNumber,
// //               row,
// //               number: num,
// //               isBooked: booked.includes(seatNumber),
// //             });
// //           }
// //         }
// //         setSeats(generatedSeats);
// //       } catch (err) {
// //         console.error(err);
// //         setError("Failed to load showtime or theater");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     loadData();
// //   }, [showtimeId]);

// //   const toggleSeat = (seatId) => {
// //     if (bookedSeats.includes(seatId)) return; // cannot select booked seats
// //     setSelectedSeats((prev) =>
// //       prev.includes(seatId)
// //         ? prev.filter((s) => s !== seatId)
// //         : [...prev, seatId]
// //     );
// //   };

// //   const handleBooking = async () => {
// //     if (selectedSeats.length === 0) return;
// //     try {
// //       await bookingsAPI.create({
// //         showTimeId: parseInt(showtimeId),
// //         seatNumbers: selectedSeats,
// //       });
// //       alert("Booking successful!");
// //       navigate("/my-bookings");
// //     } catch (err) {
// //       console.error(err);
// //       setError("Failed to create booking");
// //     }
// //   };

// //   if (loading) return <p className="text-center mt-10">Loading...</p>;
// //   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

// //   return (
// //     <div className="container mx-auto px-4 py-6">
// //       <h1 className="text-3xl font-bold mb-6 text-center">Book Seats</h1>

// //       {showtime && theater && (
// //         <div className="mb-6 bg-gray-800 p-4 rounded-lg">
// //           <p className="text-white font-semibold mb-1">
// //             Movie: {showtime.movieTitle || "Selected Movie"}
// //           </p>
// //           <p className="text-gray-400 mb-1">Theater: {theater.name}</p>
// //           <p className="text-gray-400 mb-1">
// //             Showtime: {new Date(showtime.startTime).toLocaleString()}
// //           </p>
// //         </div>
// //       )}

// //       {/* Seat Grid */}
// //       <div className="grid grid-cols-[repeat(auto-fit,minmax(40px,1fr))] gap-2">
// //         {seats.map((seat) => (
// //           <button
// //             key={seat.id}
// //             onClick={() => toggleSeat(seat.id)}
// //             disabled={seat.isBooked}
// //             className={`py-2 rounded font-medium text-white ${
// //               seat.isBooked
// //                 ? "bg-red-500 cursor-not-allowed"
// //                 : selectedSeats.includes(seat.id)
// //                 ? "bg-yellow-500"
// //                 : "bg-green-500 hover:bg-green-600"
// //             }`}
// //           >
// //             {seat.id}
// //           </button>
// //         ))}
// //       </div>

// //       {/* Selected Seats */}
// //       <div className="mt-6">
// //         <h2 className="text-xl font-semibold mb-2">Selected Seats</h2>
// //         {selectedSeats.length > 0 ? (
// //           <p>{selectedSeats.join(", ")}</p>
// //         ) : (
// //           <p>No seats selected</p>
// //         )}
// //         <button
// //           onClick={handleBooking}
// //           disabled={selectedSeats.length === 0}
// //           className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded disabled:bg-gray-500 disabled:cursor-not-allowed"
// //         >
// //           Confirm Booking
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }
// // src/pages/user/BookSeats.jsx
// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { showtimesAPI, theatersAPI, bookingsAPI } from "../../services/api";

// export default function BookSeats() {
//   const { showtimeId } = useParams();
//   const navigate = useNavigate();

//   const [showtime, setShowtime] = useState(null);
//   const [theater, setTheater] = useState(null);
//   const [seats, setSeats] = useState([]);
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const [bookedSeats, setBookedSeats] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const SEATS_PER_ROW = 10; // Adjust as desired

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         // 1. Get all showtimes and find the selected one
//         const allShowtimes = await showtimesAPI.getAll();
//         const st = allShowtimes.find((s) => s.id === parseInt(showtimeId));
//         if (!st) {
//           setError("Showtime not found");
//           setLoading(false);
//           return;
//         }
//         setShowtime(st);

//         // 2. Get theater details
//         const allTheaters = await theatersAPI.getAll();
//         const th = allTheaters.find((t) => t.id === st.theaterId);
//         if (!th) {
//           setError("Theater not found");
//           setLoading(false);
//           return;
//         }
//         setTheater(th);

//         // 3. Get already booked seats
//         let booked = [];
//         try {
//           const bookedSeatsData = await bookingsAPI.getBookedSeats(st.id);
//           booked = bookedSeatsData.flatMap(b => b.seatNumbers); // assume backend returns seat numbers
//         } catch {
//           console.warn("No booked seats data available yet.");
//         }
//         setBookedSeats(booked);

//         // 4. Generate seat layout based on capacity
//         const generatedSeats = [];
//         for (let i = 1; i <= th.capacity; i++) {
//           generatedSeats.push({
//             id: i,
//             isBooked: booked.includes(i),
//           });
//         }
//         setSeats(generatedSeats);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load showtime or theater");
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, [showtimeId]);

//   const toggleSeat = (seatId) => {
//     if (bookedSeats.includes(seatId)) return; // cannot select booked seats
//     setSelectedSeats((prev) =>
//       prev.includes(seatId)
//         ? prev.filter((s) => s !== seatId)
//         : [...prev, seatId]
//     );
//   };

//   const handleBooking = async () => {
//     if (selectedSeats.length === 0) return;
//     try {
//       await bookingsAPI.create({
//         showTimeId: parseInt(showtimeId),
//         seatNumbers: selectedSeats,
//       });
//       alert("Booking successful!");
//       navigate("/my-bookings");
//     } catch (err) {
//       console.error(err);
//       setError("Failed to create booking");
//     }
//   };

//   if (loading) return <p className="text-center mt-10">Loading...</p>;
//   if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

//   // Split seats into rows
//   const seatRows = [];
//   for (let i = 0; i < seats.length; i += SEATS_PER_ROW) {
//     seatRows.push(seats.slice(i, i + SEATS_PER_ROW));
//   }

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <h1 className="text-3xl font-bold mb-6 text-center">Book Seats</h1>

//       {showtime && theater && (
//         <div className="mb-6 bg-gray-800 p-4 rounded-lg">
//           <p className="text-white font-semibold mb-1">
//             Movie: {showtime.movieTitle || "Selected Movie"}
//           </p>
//           <p className="text-gray-400 mb-1">Theater: {theater.name}</p>
//           <p className="text-gray-400 mb-1">
//             Showtime: {new Date(showtime.startTime).toLocaleString()}
//           </p>
//         </div>
//       )}

//       {/* Seat Grid */}
//       <div className="flex flex-col gap-2 mb-4">
//         {seatRows.map((row, rowIndex) => (
//           <div key={rowIndex} className="flex gap-2 justify-center">
//             {row.map((seat) => (
//               <button
//                 key={seat.id}
//                 disabled={seat.isBooked}
//                 onClick={() => toggleSeat(seat.id)}
//                 className={`w-10 h-10 rounded font-medium text-white ${
//                   seat.isBooked
//                     ? "bg-red-500 cursor-not-allowed"
//                     : selectedSeats.includes(seat.id)
//                     ? "bg-yellow-400"
//                     : "bg-green-500 hover:bg-green-600"
//                 }`}
//               >
//                 {seat.id}
//               </button>
//             ))}
//           </div>
//         ))}
//       </div>

//       {/* Selected Seats */}
//       <div className="mb-4">
//         <h2 className="text-xl font-semibold">Selected Seats</h2>
//         {selectedSeats.length > 0 ? (
//           <p>{selectedSeats.join(", ")}</p>
//         ) : (
//           <p>No seats selected</p>
//         )}
//       </div>

//       <button
//         onClick={handleBooking}
//         disabled={selectedSeats.length === 0}
//         className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded disabled:bg-gray-500 disabled:cursor-not-allowed"
//       >
//         Confirm Booking
//       </button>
//     </div>
//   );
// }
// src/pages/user/BookSeats.jsx
// import { useState, useEffect } from "react";
// src/pages/user/BookSeats.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { showtimesAPI, theatersAPI, bookingsAPI } from "../../services/api";

export default function BookSeats() {
  const { showtimeId } = useParams();
  const navigate = useNavigate();

  const [showtime, setShowtime] = useState(null);
  const [theater, setTheater] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const SEATS_PER_ROW = 10; // Number of seats per row for layout

  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. Get all showtimes and find the selected one
        const allShowtimes = await showtimesAPI.getAll();
        const st = allShowtimes.find((s) => s.id === parseInt(showtimeId));
        if (!st) {
          setError("Showtime not found");
          setLoading(false);
          return;
        }
        setShowtime(st);

        // 2. Get theater details
        const allTheaters = await theatersAPI.getAll();
        const th = allTheaters.find((t) => t.id === st.theaterId);
        if (!th) {
          setError("Theater not found");
          setLoading(false);
          return;
        }
        setTheater(th);

        // 3. Get already booked seats from backend
        let booked = [];
        try {
          booked = await bookingsAPI.getBookedSeats(st.id); // now returns array of numbers
        } catch {
          console.warn("No booked seats data available yet.");
        }
        setBookedSeats(booked);

        // 4. Generate seat layout with absolute seat numbers
        const generatedSeats = [];
        for (let i = 1; i <= th.capacity; i++) {
          generatedSeats.push({
            id: i,
            isBooked: booked.includes(i), // mark as booked
          });
        }
        setSeats(generatedSeats);
      } catch (err) {
        console.error(err);
        setError("Failed to load showtime or theater");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [showtimeId]);

  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return; // cannot select booked seats
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) return;
    try {
      await bookingsAPI.create({
        showTimeId: parseInt(showtimeId),
        seatNumbers: selectedSeats,
      });
      alert("Booking successful!");
      navigate("/my-bookings");
    } catch (err) {
      console.error(err);
      setError("Failed to create booking");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  // Split seats into rows
  const seatRows = [];
  for (let i = 0; i < seats.length; i += SEATS_PER_ROW) {
    seatRows.push(seats.slice(i, i + SEATS_PER_ROW));
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Book Seats</h1>

      {showtime && theater && (
        <div className="mb-6 bg-gray-800 p-4 rounded-lg">
          <p className="text-white font-semibold mb-1">
            Movie: {showtime.movieTitle || "Selected Movie"}
          </p>
          <p className="text-gray-400 mb-1">Theater: {theater.name}</p>
          <p className="text-gray-400 mb-1">
            Showtime: {new Date(showtime.startTime).toLocaleString()}
          </p>
        </div>
      )}

      {/* Seat Grid */}
      <div className="flex flex-col gap-2 mb-4 items-center">
        {seatRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {row.map((seat) => (
              <button
                key={seat.id}
                disabled={seat.isBooked}
                onClick={() => toggleSeat(seat.id)}
                className={`w-10 h-10 rounded font-medium text-white flex items-center justify-center ${
                  seat.isBooked
                    ? "bg-red-600 cursor-not-allowed"
                    : selectedSeats.includes(seat.id)
                    ? "bg-yellow-400"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {seat.id}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Selected Seats */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Selected Seats</h2>
        {selectedSeats.length > 0 ? (
          <p>{selectedSeats.join(", ")}</p>
        ) : (
          <p>No seats selected</p>
        )}
      </div>

      <button
        onClick={handleBooking}
        disabled={selectedSeats.length === 0}
        className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded disabled:bg-gray-500 disabled:cursor-not-allowed"
      >
        Confirm Booking
      </button>
    </div>
  );
}
