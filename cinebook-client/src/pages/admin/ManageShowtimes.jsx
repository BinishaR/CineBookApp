import React, { useState, useEffect } from "react";
import { showtimesAPI, moviesAPI, theatersAPI } from "../../services/api";

const ManageShowTimes = () => {
  const [showtimes, setShowtimes] = useState([]);
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [formData, setFormData] = useState({
    movieId: "",
    theaterId: "",
    startTime: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const moviesData = await moviesAPI.getAll();
      const theatersData = await theatersAPI.getAll();
      const showtimesData = await showtimesAPI.getAll();

      setMovies(moviesData);
      setTheaters(theatersData);
      setShowtimes(showtimesData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const now = new Date();
  //   const selectedTime = new Date(formData.startTime);

  //   // 🚫 Validation: Past date/time
  //   if (selectedTime < now) {
  //     alert("❌ Cannot add showtime in past date/time.");
  //     return;
  //   }

  //   // 🚫 Validation: Same theater, same time, different movie
  //   const conflict = showtimes.find(
  //     (st) =>
  //       st.theaterId === formData.theaterId &&
  //       new Date(st.startTime).getTime() === selectedTime.getTime() &&
  //       st.movieId !== formData.movieId
  //   );

  //   if (conflict) {
  //     alert("❌ Cannot add different movies at the same showtime in the same theater.");
  //     return;
  //   }

  //   try {
  //     if (editingId) {
  //       await showtimesAPI.update(editingId, formData);
  //     } else {
  //       await showtimesAPI.create(formData);
  //     }
  //     setFormData({ movieId: "", theaterId: "", startTime: "" });
  //     setEditingId(null);
  //     fetchData();
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };
  const handleSubmit = async (e) => {
  e.preventDefault();

  const now = new Date();
  const selectedTime = new Date(formData.startTime);

  // 🚫 Validation: Past date/time
  if (selectedTime < now) {
    alert("❌ Cannot add showtime in past date/time.");
    return;
  }

  // ✅ Normalize both times to the minute
  const normalizeToMinuteEpoch = (dateStr) => {
    const d = new Date(dateStr);
    d.setSeconds(0, 0); // remove seconds & ms
    return d.getTime();
  };

  const selectedEpoch = normalizeToMinuteEpoch(formData.startTime);

  // 🚫 Validation: Prevent ANY movie (same or different) at same theater & time
  const conflict = showtimes.find(
    (st) =>
      st.theaterId === formData.theaterId &&
      normalizeToMinuteEpoch(st.startTime) === selectedEpoch &&
      st.id !== editingId // allow editing the same showtime
  );

  if (conflict) {
    alert("❌ Cannot add another showtime at the same date/time in the same theater.");
    return;
  }

  try {
    if (editingId) {
      await showtimesAPI.update(editingId, formData);
    } else {
      await showtimesAPI.create(formData);
    }
    setFormData({ movieId: "", theaterId: "", startTime: "" });
    setEditingId(null);
    fetchData();
  } catch (err) {
    console.error(err);
  }
};




  const handleEdit = (showtime) => {
    setFormData({
      movieId: showtime.movieId,
      theaterId: showtime.theaterId,
      startTime: showtime.startTime.slice(0, 16),
    });
    setEditingId(showtime.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this showtime?")) {
      await showtimesAPI.delete(id);
      fetchData();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage ShowTimes</h1>

      {/* 🎨 Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 bg-white p-6 rounded shadow-lg space-y-4"
      >
        <h2 className="font-semibold text-lg text-gray-800">
          {editingId ? "Edit Showtime" : "Add New Showtime"}
        </h2>

        <select
          name="movieId"
          value={formData.movieId}
          onChange={handleInputChange}
          className="w-full p-2 rounded border border-gray-300"
          required
        >
          <option value="">Select Movie</option>
          {movies.map((movie) => (
            <option key={movie.id} value={movie.id}>
              {movie.title}
            </option>
          ))}
        </select>

        <select
          name="theaterId"
          value={formData.theaterId}
          onChange={handleInputChange}
          className="w-full p-2 rounded border border-gray-300"
          required
        >
          <option value="">Select Theater</option>
          {theaters.map((theater) => (
            <option key={theater.id} value={theater.id}>
              {theater.name}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          name="startTime"
          value={formData.startTime}
          onChange={handleInputChange}
          className="w-full p-2 rounded border border-gray-300"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {editingId ? "Update Showtime" : "Add Showtime"}
        </button>
      </form>

      {/* Showtime Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {showtimes.map((st) => {
          const movie = movies.find((m) => m.id === st.movieId);
          const theater = theaters.find((t) => t.id === st.theaterId);
          return (
            <div
              key={st.id}
              className="bg-gray-800 rounded p-4 text-white relative"
            >
              <h3 className="font-semibold">{movie?.title}</h3>
              <p className="text-gray-300">{theater?.name}</p>
              <p className="text-gray-400 text-sm">
                {new Date(st.startTime).toLocaleString()}
              </p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => handleEdit(st)}
                  className="bg-blue-500 hover:bg-blue-600 py-1 px-2 rounded text-white text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(st.id)}
                  className="bg-red-500 hover:bg-red-600 py-1 px-2 rounded text-white text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ManageShowTimes;
