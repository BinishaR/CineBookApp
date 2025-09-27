// // src/services/api.js
// import axios from "axios";

// const API = axios.create({
//   baseURL: "https://localhost:7289/api", // Your backend base URL
// });

// // Attach JWT token automatically if available
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }
//   return req;
// });

// // Movies API
// export const moviesAPI = {
//   getAll: async () => {
//     const res = await API.get("/movies");
//     return res.data;
//   },
//   getById: async (id) => {
//     const res = await API.get(`/movies/${id}`);
//     return res.data;
//   },
//   create: async (movieData) => {
//     const res = await API.post("/movies", movieData);
//     return res.data;
//   },
//   update: async (id, movieData) => {
//     const res = await API.put(`/movies/${id}`, movieData);
//     return res.data;
//   },
//   delete: async (id) => {
//     const res = await API.delete(`/movies/${id}`);
//     return res.data;
//   },
// };

// // Theaters API
// export const theatersAPI = {
//   getAll: async () => {
//     const res = await API.get("/theaters");
//     return res.data;
//   },
//   getById: async (id) => {
//     const res = await API.get(`/theaters/${id}`);
//     return res.data;
//   },
//   create: async (theaterData) => {
//     const res = await API.post("/theaters", theaterData);
//     return res.data;
//   },
//   update: async (id, theaterData) => {
//     const res = await API.put(`/theaters/${id}`, theaterData);
//     return res.data;
//   },
//   delete: async (id) => {
//     const res = await API.delete(`/theaters/${id}`);
//     return res.data;
//   },
// };

// // Showtimes API
// export const showtimesAPI = {
//   getAll: async () => {
//     const res = await API.get("/showtimes");
//     return res.data;
//   },
//   getById: async (id) => {
//     const res = await API.get(`/showtimes/${id}`);
//     return res.data;
//   },
//   create: async (showtimeData) => {
//     const res = await API.post("/showtimes", showtimeData);
//     return res.data;
//   },
//   update: async (id, showtimeData) => {
//     const res = await API.put(`/showtimes/${id}`, showtimeData);
//     return res.data;
//   },
//   delete: async (id) => {
//     const res = await API.delete(`/showtimes/${id}`);
//     return res.data;
//   },
// };

// // Bookings API (for users)
// export const bookingsAPI = {
//   create: async (bookingData) => {
//     const res = await API.post("/bookings", bookingData);
//     return res.data;
//   },
//   getMyBookings: async () => {
//     // Fixed backend route
//     const res = await API.get("/bookings/mybookings");
//     return res.data;
//   },
//   getBookedSeats: async (showtimeId) => {
//     // New API to fetch already booked seats for a showtime
//     // Make sure your backend has a route like: /api/bookings/showtime/{id}
//     const res = await API.get(`/bookings/showtime/${showtimeId}`);
//     return res.data; // should return an array of booked seat numbers
//   },
// };

// export default API;
// src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://localhost:7289/api", // Your backend base URL
});

// Attach JWT token automatically if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Movies API
export const moviesAPI = {
  getAll: async () => {
    const res = await API.get("/movies");
    return res.data;
  },
  getById: async (id) => {
    const res = await API.get(`/movies/${id}`);
    return res.data;
  },
  create: async (movieData) => {
    const res = await API.post("/movies", movieData);
    return res.data;
  },
  update: async (id, movieData) => {
    const res = await API.put(`/movies/${id}`, movieData);
    return res.data;
  },
  delete: async (id) => {
    const res = await API.delete(`/movies/${id}`);
    return res.data;
  },
};

// Theaters API
export const theatersAPI = {
  getAll: async () => {
    const res = await API.get("/theaters");
    return res.data;
  },
  getById: async (id) => {
    const res = await API.get(`/theaters/${id}`);
    return res.data;
  },
  create: async (theaterData) => {
    const res = await API.post("/theaters", theaterData);
    return res.data;
  },
  update: async (id, theaterData) => {
    const res = await API.put(`/theaters/${id}`, theaterData);
    return res.data;
  },
  delete: async (id) => {
    const res = await API.delete(`/theaters/${id}`);
    return res.data;
  },
};

// Showtimes API
export const showtimesAPI = {
  getAll: async () => {
    const res = await API.get("/showtimes");
    return res.data;
  },
  getById: async (id) => {
    const res = await API.get(`/showtimes/${id}`);
    return res.data;
  },
  create: async (showtimeData) => {
    const res = await API.post("/showtimes", showtimeData);
    return res.data;
  },
  update: async (id, showtimeData) => {
    const res = await API.put(`/showtimes/${id}`, showtimeData);
    return res.data;
  },
  delete: async (id) => {
    const res = await API.delete(`/showtimes/${id}`);
    return res.data;
  },
};

// Bookings API (for users)
export const bookingsAPI = {
  // Create a new booking
  create: async (bookingData) => {
    const res = await API.post("/bookings", bookingData);
    return res.data;
  },

  // Get bookings of logged-in user
  getMyBookings: async () => {
    const res = await API.get("/bookings/mybookings");
    return res.data;
  },

  // Get all booked seat numbers for a showtime
  getBookedSeats: async (showtimeId) => {
    // Make sure your backend route is: /api/bookings/booked-seats/{showtimeId}
    // Returns an array of numbers: [34, 35, 36]
    const res = await API.get(`/bookings/booked-seats/${showtimeId}`);
    return res.data;
  },
};

export default API;
