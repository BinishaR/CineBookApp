// import React, { useState } from "react";
// import ManageMovies from "./ManageMovies";
// import ManageTheaters from "./ManageTheaters";
// import ManageShowTimes from "./ManageShowtimes";

// export default function AdminDashboard() {
//   const [activeTab, setActiveTab] = useState("movies");

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       {/* Tabs / Buttons */}
//       <div className="flex gap-4 mb-6">
//         <button
//           onClick={() => setActiveTab("movies")}
//           className={`px-4 py-2 rounded ${
//             activeTab === "movies" ? "bg-blue-500 text-white" : "bg-gray-200"
//           }`}
//         >
//           Manage Movies
//         </button>

//         <button
//           onClick={() => setActiveTab("theaters")}
//           className={`px-4 py-2 rounded ${
//             activeTab === "theaters" ? "bg-blue-500 text-white" : "bg-gray-200"
//           }`}
//         >
//           Manage Theaters
//         </button>

//         <button
//           onClick={() => setActiveTab("showtimes")}
//           className={`px-4 py-2 rounded ${
//             activeTab === "showtimes" ? "bg-blue-500 text-white" : "bg-gray-200"
//           }`}
//         >
//           Manage ShowTimes
//         </button>
//       </div>

//       {/* Render Active Tab */}
//       <div className="bg-gray-50 p-4 rounded shadow">
//         {activeTab === "movies" && <ManageMovies />}
//         {activeTab === "theaters" && <ManageTheaters />}
//         {activeTab === "showtimes" && <ManageShowTimes />}
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import ManageMovies from "./ManageMovies";
import ManageTheaters from "./ManageTheaters";
import ManageShowTimes from "./ManageShowtimes";

// Reuse existing user components
import SelectShowTimes from "../user/SelectShowtime";
import MyBookings from "../user/MyBookings";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("adminMovies"); // default admin tab

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {/* Admin management tabs */}
        <button
          onClick={() => setActiveTab("adminMovies")}
          className={`px-4 py-2 rounded ${
            activeTab === "adminMovies" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Manage Movies
        </button>

        <button
          onClick={() => setActiveTab("theaters")}
          className={`px-4 py-2 rounded ${
            activeTab === "theaters" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Manage Theaters
        </button>

        <button
          onClick={() => setActiveTab("showtimes")}
          className={`px-4 py-2 rounded ${
            activeTab === "showtimes" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Manage ShowTimes
        </button>

        {/* User-style tabs for admin */}
        {/* <button
          onClick={() => setActiveTab("userMovies")}
          className={`px-4 py-2 rounded ${
            activeTab === "userMovies" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          Movies
        </button> */}

        {/* <button
          onClick={() => setActiveTab("userBookings")}
          className={`px-4 py-2 rounded ${
            activeTab === "userBookings" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          My Bookings
        </button> */}
      </div>

      {/* Render Active Tab */}
      <div className="bg-gray-50 p-4 rounded shadow">
        {/* Admin-only tabs */}
        {activeTab === "adminMovies" && <ManageMovies />}
        {activeTab === "theaters" && <ManageTheaters />}
        {activeTab === "showtimes" && <ManageShowTimes />}

        {/* User-style tabs */}
        {activeTab === "userMovies" && <SelectShowTimes />}
        {activeTab === "userBookings" && <MyBookings />}
      </div>
    </div>
  );
}
