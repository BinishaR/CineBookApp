// src/pages/user/MyBookings.jsx
import { useEffect, useState } from "react";
import { bookingsAPI, showtimesAPI } from "../../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBookings = async () => {
      try {
        // fetch user bookings
        const userBookings = await bookingsAPI.getMyBookings();
        setBookings(userBookings);

        // fetch all showtimes once
        const allShowtimes = await showtimesAPI.getAll();
        setShowtimes(allShowtimes);
      } catch (err) {
        console.error(err);
        setError("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    loadBookings();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">My Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-center">You have no bookings</p>
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => {
            const st = showtimes.find((s) => s.id === booking.showTimeId);

            return (
              <div
                key={booking.id}
                className="p-4 bg-gray-800 rounded-lg flex flex-col"
              >
                <p className="text-white font-semibold">
                  {st ? st.movieTitle : "Unknown Movie"}
                </p>
                <p className="text-gray-400">
                  {st ? st.theaterName : "Unknown Theater"}
                </p>
                <p className="text-gray-400">
                  {st
                    ? new Date(st.startTime).toLocaleString()
                    : "Unknown Time"}
                </p>
                <p className="text-gray-300 mt-2">
                  Seats: {booking.seatNumbers.join(", ")}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
