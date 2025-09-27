
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Layout from "./Layout";
// import ProtectedRoute from "./components/ProtectedRoute";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";

// import Movies from "./pages/user/Movies";
// import BookSeats from "./pages/user/BookSeats";
// import MyBookings from "./pages/user/MyBookings";
// import SelectShowtime from "./pages/user/SelectShowtime";

// import AdminDashboard from "./pages/admin/AdminDashboard";
// import ManageMovies from "./pages/admin/ManageMovies";
// import ManageTheaters from "./pages/admin/ManageTheaters";
// import ManageShowTimes from "./pages/admin/ManageShowtimes";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route element={<Layout />}>
//           {/* Public Routes */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* User Routes (Protected) */}
//           <Route
//             path="/movies"
//             element={
//               <ProtectedRoute>
//                 <Movies />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/select-showtime/:movieId"
//             element={
//               <ProtectedRoute>
//                 <SelectShowtime />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/book-seats/:showtimeId"
//             element={
//               <ProtectedRoute>
//                 <BookSeats />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/my-bookings"
//             element={
//               <ProtectedRoute>
//                 <MyBookings />
//               </ProtectedRoute>
//             }
//           />

//           {/* Admin Routes (Protected) */}
//           <Route
//             path="/admin"
//             element={
//               <ProtectedRoute>
//                 <AdminDashboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/movies"
//             element={
//               <ProtectedRoute>
//                 <ManageMovies />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/theaters"
//             element={
//               <ProtectedRoute>
//                 <ManageTheaters />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/showtimes"
//             element={
//               <ProtectedRoute>
//                 <ManageShowTimes />
//               </ProtectedRoute>
//             }
//           />

//           {/* Catch-all fallback */}
//           <Route
//             path="*"
//             element={<p className="text-center mt-10">404 - Page Not Found</p>}
//           />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Movies from "./pages/user/Movies";
import BookSeats from "./pages/user/BookSeats";
import MyBookings from "./pages/user/MyBookings";
import SelectShowtime from "./pages/user/SelectShowtime";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageMovies from "./pages/admin/ManageMovies";
import ManageTheaters from "./pages/admin/ManageTheaters";
import ManageShowTimes from "./pages/admin/ManageShowtimes";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User Routes (Protected) */}
          <Route
            path="/movies"
            element={
              <ProtectedRoute>
                <Movies />
              </ProtectedRoute>
            }
          />
          <Route
            path="/select-showtime/:movieId"
            element={
              <ProtectedRoute>
                <SelectShowtime />
              </ProtectedRoute>
            }
          />
          <Route
            path="/book-seats/:showtimeId"
            element={
              <ProtectedRoute>
                <BookSeats />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes (Admin Protected) */}
          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/movies"
            element={
              <AdminProtectedRoute>
                <ManageMovies />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/theaters"
            element={
              <AdminProtectedRoute>
                <ManageTheaters />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/showtimes"
            element={
              <AdminProtectedRoute>
                <ManageShowTimes />
              </AdminProtectedRoute>
            }
          />

          {/* Catch-all fallback */}
          <Route
            path="*"
            element={<p className="text-center mt-10">404 - Page Not Found</p>}
          />
        </Route>
      </Routes>
    </Router>
  );
}
