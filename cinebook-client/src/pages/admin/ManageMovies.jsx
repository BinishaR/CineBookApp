// // src/pages/admin/ManageMovies.jsx
// import React, { useState, useEffect } from "react";
// import { moviesAPI } from "../../services/api";

// const ManageMovies = () => {
//   const [movies, setMovies] = useState([]);
//   const [formData, setFormData] = useState({
//     title: "",
//     genre: "",
//     description: "",
//     durationMinutes: "",
//     startDate: "",
//     endDate: "",
//     posterImage: null,
//   });
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchMovies();
//   }, []);

//   const fetchMovies = async () => {
//     try {
//       const data = await moviesAPI.getAll();
//       setMovies(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;
//     if (files) {
//       setFormData({ ...formData, [name]: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const movieData = new FormData();
//       for (const key in formData) {
//         movieData.append(key, formData[key]);
//       }

//       if (editingId) {
//         await moviesAPI.update(editingId, movieData);
//       } else {
//         await moviesAPI.create(movieData);
//       }

//       setFormData({
//         title: "",
//         genre: "",
//         description: "",
//         durationMinutes: "",
//         startDate: "",
//         endDate: "",
//         posterImage: null,
//       });
//       setEditingId(null);
//       fetchMovies();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleEdit = (movie) => {
//     setFormData({
//       title: movie.title,
//       genre: movie.genre,
//       description: movie.description,
//       durationMinutes: movie.durationMinutes,
//       startDate: movie.startDate.slice(0, 10),
//       endDate: movie.endDate.slice(0, 10),
//       posterImage: null,
//     });
//     setEditingId(movie.id);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this movie?")) {
//       await moviesAPI.delete(id);
//       fetchMovies();
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Manage Movies</h1>

//       <form onSubmit={handleSubmit} className="mb-8 bg-gray-800 p-4 rounded text-white space-y-4">
//         <h2 className="font-semibold text-lg">{editingId ? "Edit Movie" : "Add New Movie"}</h2>

//         <div className="flex flex-col sm:flex-row gap-4">
//           <input
//             type="text"
//             name="title"
//             placeholder="Title"
//             value={formData.title}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//           <input
//             type="text"
//             name="genre"
//             placeholder="Genre"
//             value={formData.genre}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//         </div>

//         <textarea
//           name="description"
//           placeholder="Description"
//           value={formData.description}
//           onChange={handleInputChange}
//           className="w-full p-2 rounded text-black"
//           rows={3}
//           required
//         />

//         <div className="flex flex-col sm:flex-row gap-4">
//           <input
//             type="number"
//             name="durationMinutes"
//             placeholder="Duration (minutes)"
//             value={formData.durationMinutes}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//           <input
//             type="date"
//             name="startDate"
//             placeholder="Start Date"
//             value={formData.startDate}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//           <input
//             type="date"
//             name="endDate"
//             placeholder="End Date"
//             value={formData.endDate}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//         </div>

//         <input
//           type="file"
//           name="posterImage"
//           accept="image/*"
//           onChange={handleInputChange}
//           className="w-full p-2 rounded text-black"
//         />

//         <button
//           type="submit"
//           className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded"
//         >
//           {editingId ? "Update Movie" : "Add Movie"}
//         </button>
//       </form>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {movies.map((movie) => (
//           <div key={movie.id} className="bg-gray-800 rounded p-4 text-white relative">
//             <img
//               src={`https://localhost:7289${movie.posterImageUrl}`}
//               alt={movie.title}
//               className="w-full h-48 object-cover rounded mb-2"
//             />
//             <h3 className="font-semibold">{movie.title}</h3>
//             <p className="text-gray-300 text-sm">{movie.genre}</p>
//             <p className="text-gray-400 text-xs">
//               {new Date(movie.startDate).toLocaleDateString()} - {new Date(movie.endDate).toLocaleDateString()}
//             </p>

//             <div className="flex gap-2 mt-2">
//               <button
//                 onClick={() => handleEdit(movie)}
//                 className="bg-blue-500 hover:bg-blue-600 py-1 px-2 rounded text-white text-sm"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(movie.id)}
//                 className="bg-red-500 hover:bg-red-600 py-1 px-2 rounded text-white text-sm"
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageMovies;
// src/pages/admin/ManageMovies.jsx
import React, { useState, useEffect } from "react";
import { moviesAPI } from "../../services/api";

const ManageMovies = () => {
  const [movies, setMovies] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    description: "",
    durationMinutes: "",
    startDate: "",
    endDate: "",
    posterImage: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const data = await moviesAPI.getAll();
      setMovies(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const movieData = new FormData();
      for (const key in formData) {
        movieData.append(key, formData[key]);
      }

      if (editingId) {
        await moviesAPI.update(editingId, movieData);
      } else {
        await moviesAPI.create(movieData);
      }

      setFormData({
        title: "",
        genre: "",
        description: "",
        durationMinutes: "",
        startDate: "",
        endDate: "",
        posterImage: null,
      });
      setEditingId(null);
      fetchMovies();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (movie) => {
    setFormData({
      title: movie.title,
      genre: movie.genre,
      description: movie.description,
      durationMinutes: movie.durationMinutes,
      startDate: movie.startDate.slice(0, 10),
      endDate: movie.endDate.slice(0, 10),
      posterImage: null,
    });
    setEditingId(movie.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      await moviesAPI.delete(id);
      fetchMovies();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Movies</h1>

      {/* 🎨 Updated form colors */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 bg-white p-6 rounded shadow-lg space-y-4"
      >
        <h2 className="font-semibold text-lg text-gray-800">
          {editingId ? "Edit Movie" : "Add New Movie"}
        </h2>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={formData.genre}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
        </div>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleInputChange}
          className="w-full p-2 rounded border border-gray-300"
          rows={3}
          required
        />

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="number"
            name="durationMinutes"
            placeholder="Duration (minutes)"
            value={formData.durationMinutes}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
          <input
            type="date"
            name="endDate"
            value={formData.endDate}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
        </div>

        <input
          type="file"
          name="posterImage"
          accept="image/*"
          onChange={handleInputChange}
          className="w-full p-2 rounded border border-gray-300"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {editingId ? "Update Movie" : "Add Movie"}
        </button>
      </form>

      {/* Movie list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-800 rounded p-4 text-white relative"
          >
            <img
              src={`https://localhost:7289${movie.posterImageUrl}`}
              alt={movie.title}
              className="w-full h-48 object-cover rounded mb-2"
            />
            <h3 className="font-semibold">{movie.title}</h3>
            <p className="text-gray-300 text-sm">{movie.genre}</p>
            <p className="text-gray-400 text-xs">
              {new Date(movie.startDate).toLocaleDateString()} -{" "}
              {new Date(movie.endDate).toLocaleDateString()}
            </p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(movie)}
                className="bg-blue-500 hover:bg-blue-600 py-1 px-2 rounded text-white text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(movie.id)}
                className="bg-red-500 hover:bg-red-600 py-1 px-2 rounded text-white text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageMovies;
