import React, { useEffect, useState } from "react";
import API from "../services/api";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await API.get("/bookings");
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Movie</th>
              <th className="border p-2">Theater</th>
              <th className="border p-2">Show Time</th>
              <th className="border p-2">Seats</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td className="border p-2">{b.showTime.movieTitle}</td>
                <td className="border p-2">{b.showTime.theaterName}</td>
                <td className="border p-2">{new Date(b.showTime.startTime).toLocaleString()}</td>
                <td className="border p-2">{b.seatNumbers.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Bookings;
