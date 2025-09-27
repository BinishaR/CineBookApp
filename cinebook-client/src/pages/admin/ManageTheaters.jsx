// // // src/pages/admin/ManageTheaters.jsx
// // import React, { useState, useEffect } from "react";
// // import { theatersAPI } from "../../services/api";

// // const ManageTheaters = () => {
// //   const [theaters, setTheaters] = useState([]);
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     location: "",
// //     rows: "",
// //     seatsPerRow: "",
// //   });
// //   const [editingId, setEditingId] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     fetchTheaters();
// //   }, []);

// //   const fetchTheaters = async () => {
// //     try {
// //       const data = await theatersAPI.getAll();
// //       setTheaters(data);
// //     } catch (err) {
// //       console.error(err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData({ ...formData, [name]: value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       if (editingId) {
// //         await theatersAPI.update(editingId, formData);
// //       } else {
// //         await theatersAPI.create(formData);
// //       }

// //       setFormData({ name: "", location: "", rows: "", seatsPerRow: "" });
// //       setEditingId(null);
// //       fetchTheaters();
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   const handleEdit = (theater) => {
// //     setFormData({
// //       name: theater.name,
// //       location: theater.location,
// //       rows: theater.rows,
// //       seatsPerRow: theater.seatsPerRow,
// //     });
// //     setEditingId(theater.id);
// //   };

// //   const handleDelete = async (id) => {
// //     if (window.confirm("Are you sure you want to delete this theater?")) {
// //       await theatersAPI.delete(id);
// //       fetchTheaters();
// //     }
// //   };

// //   if (loading) return <div>Loading...</div>;

// //   return (
// //     <div className="container mx-auto p-4">
// //       <h1 className="text-2xl font-bold mb-4">Manage Theaters</h1>

// //       <form onSubmit={handleSubmit} className="mb-8 bg-gray-800 p-4 rounded text-white space-y-4">
// //         <h2 className="font-semibold text-lg">{editingId ? "Edit Theater" : "Add New Theater"}</h2>

// //         <div className="flex flex-col sm:flex-row gap-4">
// //           <input
// //             type="text"
// //             name="name"
// //             placeholder="Theater Name"
// //             value={formData.name}
// //             onChange={handleInputChange}
// //             className="flex-1 p-2 rounded text-black"
// //             required
// //           />
// //           <input
// //             type="text"
// //             name="location"
// //             placeholder="Location"
// //             value={formData.location}
// //             onChange={handleInputChange}
// //             className="flex-1 p-2 rounded text-black"
// //             required
// //           />
// //         </div>

// //         <div className="flex flex-col sm:flex-row gap-4">
// //           <input
// //             type="number"
// //             name="rows"
// //             placeholder="Rows"
// //             value={formData.rows}
// //             onChange={handleInputChange}
// //             className="flex-1 p-2 rounded text-black"
// //             required
// //           />
// //           <input
// //             type="number"
// //             name="seatsPerRow"
// //             placeholder="Seats per Row"
// //             value={formData.seatsPerRow}
// //             onChange={handleInputChange}
// //             className="flex-1 p-2 rounded text-black"
// //             required
// //           />
// //         </div>

// //         <button
// //           type="submit"
// //           className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded"
// //         >
// //           {editingId ? "Update Theater" : "Add Theater"}
// //         </button>
// //       </form>

// //       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
// //         {theaters.map((theater) => (
// //           <div key={theater.id} className="bg-gray-800 rounded p-4 text-white relative">
// //             <h3 className="font-semibold">{theater.name}</h3>
// //             <p className="text-gray-300">{theater.location}</p>
// //             <p className="text-gray-400 text-sm">Rows: {theater.rows} | Seats/Row: {theater.seatsPerRow}</p>

// //             <div className="flex gap-2 mt-2">
// //               <button
// //                 onClick={() => handleEdit(theater)}
// //                 className="bg-blue-500 hover:bg-blue-600 py-1 px-2 rounded text-white text-sm"
// //               >
// //                 Edit
// //               </button>
// //               <button
// //                 onClick={() => handleDelete(theater.id)}
// //                 className="bg-red-500 hover:bg-red-600 py-1 px-2 rounded text-white text-sm"
// //               >
// //                 Delete
// //               </button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ManageTheaters;
// // src/pages/admin/ManageTheaters.jsx
// import React, { useState, useEffect } from "react";
// import { theatersAPI } from "../../services/api";

// const ManageTheaters = () => {
//   const [theaters, setTheaters] = useState([]);
//   const [formData, setFormData] = useState({
//     name: "",
//     location: "",
//     capacity: "",
//   });
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchTheaters();
//   }, []);

//   const fetchTheaters = async () => {
//     try {
//       const data = await theatersAPI.getAll();
//       setTheaters(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingId) {
//         await theatersAPI.update(editingId, formData);
//       } else {
//         await theatersAPI.create(formData);
//       }

//       setFormData({ name: "", location: "", capacity: "" });
//       setEditingId(null);
//       fetchTheaters();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleEdit = (theater) => {
//     setFormData({
//       name: theater.name,
//       location: theater.location,
//       capacity: theater.capacity,
//     });
//     setEditingId(theater.id);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this theater?")) {
//       await theatersAPI.delete(id);
//       fetchTheaters();
//     }
//   };

//   if (loading) return <div>Loading...</div>;

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Manage Theaters</h1>

//       <form onSubmit={handleSubmit} className="mb-8 bg-gray-800 p-4 rounded text-white space-y-4">
//         <h2 className="font-semibold text-lg">{editingId ? "Edit Theater" : "Add New Theater"}</h2>

//         <div className="flex flex-col sm:flex-row gap-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Theater Name"
//             value={formData.name}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//           <input
//             type="text"
//             name="location"
//             placeholder="Location"
//             value={formData.location}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//         </div>

//         <div className="flex flex-col sm:flex-row gap-4">
//           <input
//             type="number"
//             name="capacity"
//             placeholder="Capacity"
//             value={formData.capacity}
//             onChange={handleInputChange}
//             className="flex-1 p-2 rounded text-black"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded"
//         >
//           {editingId ? "Update Theater" : "Add Theater"}
//         </button>
//       </form>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {theaters.map((theater) => (
//           <div key={theater.id} className="bg-gray-800 rounded p-4 text-white relative">
//             <h3 className="font-semibold">{theater.name}</h3>
//             <p className="text-gray-300">{theater.location}</p>
//             <p className="text-gray-400 text-sm">Capacity: {theater.capacity}</p>

//             <div className="flex gap-2 mt-2">
//               <button
//                 onClick={() => handleEdit(theater)}
//                 className="bg-blue-500 hover:bg-blue-600 py-1 px-2 rounded text-white text-sm"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(theater.id)}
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

// export default ManageTheaters;
// src/pages/admin/ManageTheaters.jsx
import React, { useState, useEffect } from "react";
import { theatersAPI } from "../../services/api";

const ManageTheaters = () => {
  const [theaters, setTheaters] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTheaters();
  }, []);

  const fetchTheaters = async () => {
    try {
      const data = await theatersAPI.getAll();
      setTheaters(data);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await theatersAPI.update(editingId, formData);
      } else {
        await theatersAPI.create(formData);
      }

      setFormData({ name: "", location: "", capacity: "" });
      setEditingId(null);
      fetchTheaters();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (theater) => {
    setFormData({
      name: theater.name,
      location: theater.location,
      capacity: theater.capacity,
    });
    setEditingId(theater.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this theater?")) {
      await theatersAPI.delete(id);
      fetchTheaters();
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Theaters</h1>

      {/* 🎨 Updated form colors */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 bg-white p-6 rounded shadow-lg space-y-4"
      >
        <h2 className="font-semibold text-lg text-gray-800">
          {editingId ? "Edit Theater" : "Add New Theater"}
        </h2>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            name="name"
            placeholder="Theater Name"
            value={formData.name}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="number"
            name="capacity"
            placeholder="Capacity"
            value={formData.capacity}
            onChange={handleInputChange}
            className="flex-1 p-2 rounded border border-gray-300"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {editingId ? "Update Theater" : "Add Theater"}
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {theaters.map((theater) => (
          <div
            key={theater.id}
            className="bg-gray-800 rounded p-4 text-white relative"
          >
            <h3 className="font-semibold">{theater.name}</h3>
            <p className="text-gray-300">{theater.location}</p>
            <p className="text-gray-400 text-sm">
              Capacity: {theater.capacity}
            </p>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleEdit(theater)}
                className="bg-blue-500 hover:bg-blue-600 py-1 px-2 rounded text-white text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(theater.id)}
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

export default ManageTheaters;
