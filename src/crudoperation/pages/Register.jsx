import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const [formdata, setFormdata] = useState({
    username: "",
    age: "",
    email: "",
    password: "",
    dob: "",
    city: "",
    gender: "",
  });
  const navigate = useNavigate();
  const { username, age, email, password, dob, city, gender } = formdata;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  };

  const handleForm = async (e) => {
    e.preventDefault();
    console.log(formdata);
    //! send the data to backend for register purpose
    // if register done successfully then navigate to login page
    try {
      if (
        !username ||
        !age ||
        !email ||
        !password ||
        !dob ||
        !city ||
        !gender
      ) {
        toast.error("All fileds are required", { position: "top-center" });
        return;
      }
      const { data } = await axios.post(
        "http://localhost:3000/users",
        formdata,
      );
      console.log(data);
      toast.success("Register successfully", { position: "top-right" });
      setFormdata({
        username: "",
        age: "",
        email: "",
        password: "",
        dob: "",
        city: "",
        gender: "",
      });
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-cyan-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        <form onSubmit={handleForm} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formdata.username}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="number"
            name="age"
           placeholder="Age"
            value={formdata.age}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formdata.email}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formdata.password}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="date"
            name="dob"
            value={formdata.dob}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
          />
          <select
            name="city"
            value={formdata.city}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select City</option>
            <option value="Delhi">Delhi</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Mumbai">Mumbai</option>
          </select>
          <div className="flex gap-4">
            <lebel>
              <input
                type="radio"
                name="gender"
                value="Male"
                onChange={handleChange}
                checked={formdata.gender === "Male"}
              />
              Male
            </lebel>
             <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                onChange={handleChange}
                checked={formdata.gender === "Female"}
              /> Female
            </label>
            <lebel>
              <input
                type="radio"
                name="gender"
                value="Others"
                onChange={handleChange}
                checked={formdata.gender === "Others"}
              />
              Others
            </lebel>
          </div>
          <button
            type="submit"
            className="w-full py-2 text-white font-semibold rounded-md 
            bg-gradient-to-r from-indigo-500 to-blue-500 
            hover:from-indigo-600 hover:to-blue-600 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
