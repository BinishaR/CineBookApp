// import React, { useState } from "react";
// import API from "../services/api";
// import { useNavigate, Link } from "react-router-dom";

// const Register = () => {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [errors, setErrors] = useState({}); // store errors by field
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrors({});

//     // --- Client-side confirm password validation ---
//     if (password !== confirmPassword) {
//       setErrors({ confirmPassword: "Passwords do not match." });
//       return; // stop form submission
//     }

//     try {
//       await API.post("/auth/register", {
//         username,
//         email,
//         password,
//         confirmPassword,
//       });

//       alert("Registration successful! Please login.");
//       navigate("/login");
//     } catch (err) {
//       if (err.response && err.response.data && err.response.data.errors) {
//         // backend sends errors array, map them to fields
//         const newErrors = {};
//         err.response.data.errors.forEach((msg) => {
//           if (msg.toLowerCase().includes("username")) newErrors.username = msg;
//           else if (msg.toLowerCase().includes("email")) newErrors.email = msg;
//           else if (msg.toLowerCase().includes("password")) newErrors.password = msg;
//           else if (msg.toLowerCase().includes("confirm")) newErrors.confirmPassword = msg;
//         });
//         setErrors(newErrors);
//       } else {
//         setErrors({ general: "Registration failed. Try again." });
//       }
//     }
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded shadow-md w-full max-w-sm"
//       >
//         <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

//         {/* Username */}
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           className="w-full p-2 mb-1 border rounded"
//           required
//         />
//         {errors.username && (
//           <p className="text-red-500 text-sm mb-2">{errors.username}</p>
//         )}

//         {/* Email */}
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full p-2 mb-1 border rounded"
//           required
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mb-2">{errors.email}</p>
//         )}

//         {/* Password */}
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full p-2 mb-1 border rounded"
//           required
//         />
//         {errors.password && (
//           <p className="text-red-500 text-sm mb-2">{errors.password}</p>
//         )}

//         {/* Confirm Password */}
//         <input
//           type="password"
//           placeholder="Confirm Password"
//           value={confirmPassword}
//           onChange={(e) => setConfirmPassword(e.target.value)}
//           className="w-full p-2 mb-1 border rounded"
//           required
//         />
//         {errors.confirmPassword && (
//           <p className="text-red-500 text-sm mb-2">{errors.confirmPassword}</p>
//         )}

//         {/* General error (fallback) */}
//         {errors.general && (
//           <p className="text-red-500 text-sm mb-2">{errors.general}</p>
//         )}

//         <button
//           type="submit"
//           className="w-full py-2 bg-yellow-500 hover:bg-yellow-400 rounded font-bold"
//         >
//           Register
//         </button>

//         <p className="mt-3 text-sm text-gray-600">
//           Already registered?{" "}
//           <Link to="/login" className="text-blue-500 hover:underline">
//             Login here
//           </Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Register;
import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({}); 
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (password !== confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match." });
      return;
    }

    try {
      // 🔹 Call your backend register API
      const res = await API.post("/auth/register", {
        username,
        email,
        password,
        confirmPassword,
      });

      // ✅ Instead of asking them to login, store the token directly
      if (res.data && res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role || "User");
        localStorage.setItem("username", username);

        // redirect user to movies page (or home)
        navigate("/movies");
      } else {
        alert("Registration successful, but login info missing. Please login.");
        navigate("/login");
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.errors) {
        const newErrors = {};
        err.response.data.errors.forEach((msg) => {
          if (msg.toLowerCase().includes("username")) newErrors.username = msg;
          else if (msg.toLowerCase().includes("email")) newErrors.email = msg;
          else if (msg.toLowerCase().includes("password")) newErrors.password = msg;
          else if (msg.toLowerCase().includes("confirm")) newErrors.confirmPassword = msg;
        });
        setErrors(newErrors);
      } else {
        setErrors({ general: "Registration failed. Try again." });
      }
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 mb-1 border rounded"
          required
        />
        {errors.username && <p className="text-red-500 text-sm mb-2">{errors.username}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-1 border rounded"
          required
        />
        {errors.email && <p className="text-red-500 text-sm mb-2">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-1 border rounded"
          required
        />
        {errors.password && <p className="text-red-500 text-sm mb-2">{errors.password}</p>}

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 mb-1 border rounded"
          required
        />
        {errors.confirmPassword && <p className="text-red-500 text-sm mb-2">{errors.confirmPassword}</p>}

        {errors.general && <p className="text-red-500 text-sm mb-2">{errors.general}</p>}

        <button
          type="submit"
          className="w-full py-2 bg-yellow-500 hover:bg-yellow-400 rounded font-bold"
        >
          Register
        </button>

        <p className="mt-3 text-sm text-gray-600">
          Already registered?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
