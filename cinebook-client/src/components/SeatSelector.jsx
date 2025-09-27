// import React from "react";

// const SeatSelector = ({ seats, selectedSeats, onSelect }) => {
//   return (
//     <div className="grid grid-cols-8 gap-2 mt-4">
//       {seats.map((seat) => {
//         const isBooked = seat.isBooked;
//         const isSelected = selectedSeats.includes(seat.seatNumber);
//         return (
//           <button
//             key={seat.seatNumber}
//             disabled={isBooked}
//             onClick={() => onSelect(seat.seatNumber)}
//             className={`w-10 h-10 rounded ${
//               isBooked
//                 ? "bg-gray-400 cursor-not-allowed"
//                 : isSelected
//                 ? "bg-yellow-500"
//                 : "bg-green-500 hover:bg-green-400"
//             }`}
//           >
//             {seat.seatNumber}
//           </button>
//         );
//       })}
//     </div>
//   );
// };

// export default SeatSelector;

import React from "react";

const SeatSelector = ({ seats, selectedSeats, onSelectSeat }) => {
  return (
    <div className="grid grid-cols-10 gap-2">
      {seats.map(seat => {
        const isSelected = selectedSeats.includes(seat.id);
        const bgColor = seat.isBooked ? "bg-red-500" : isSelected ? "bg-green-500" : "bg-gray-400";
        return (
          <div
            key={seat.id}
            onClick={() => !seat.isBooked && onSelectSeat(seat.id)}
            className={`w-8 h-8 flex items-center justify-center text-white font-bold rounded cursor-pointer ${bgColor}`}
          >
            {seat.number}
          </div>
        );
      })}
    </div>
  );
};

export default SeatSelector;
