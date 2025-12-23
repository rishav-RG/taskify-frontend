import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';

const Signup = () => {

  const [formErrors, setFormErrors] = useState([]);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigateTo = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setFormErrors([]);
    try {
      const response = await axios.post("http://localhost:4003/user/signup", {
        username,
        email,
        password
      },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json"
          }
        })
      toast.success(response.data.message || "User Registered");
      console.log(response.data);
      localStorage.setItem("jwt", data.token);
      navigateTo("/login");
      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log(error);

      const data = error?.response?.data;

      const errorsArray =
        Array.isArray(data?.errors) ? data.errors
          : typeof data?.errors === "string" ? [data.errors]
            : data?.message ? [data.message]
              : error?.message ? [error.message]
                : ["User registration failed"];

      setFormErrors(errorsArray);
      toast.error("User registration failed");
    }
  }

  return (
    <div className='flex h-screen justify-center items-center bg-gray-300'>
      <div className='max-w-md p-8 bg-sky-100 rounded-lg shadow-lg'>
        <h2 className='text-2xl font-bold'>Create account for <span className='text-blue-400'>TASKIFY</span></h2>

        <form onSubmit={handleRegister}>

          {formErrors.length > 0 && (
            <div className='mt-4 rounded-md border border-red-300 bg-red-100 p-3'>
              {formErrors.map((err, idx) => (
                <p key={idx} className='text-sm font-medium text-red-700'>
                  {err}
                </p>
              ))}
            </div>
          )}

          <div className='mt-4 mb-4'>
            <label htmlFor="" className='block font-bold'>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value) }}
              placeholder='Enter username'
              className='block w-full border-gray-500 border-2 rounded-md pl-3 py-1 outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-200/60 hover:border-gray-600' />
          </div>

          <div className='mb-4'>
            <label htmlFor="" className='block font-bold'>Email</label>
            <input
              type="text"
              value={email}
              onChange={(e) => { setEmail(e.target.value) }}
              placeholder='Enter email'
              className='block w-full border-gray-500 border-2 rounded-md pl-3 py-1 outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-200/60 hover:border-gray-600' />
          </div>

          <div className='mb-4'>
            <label htmlFor="" className='block font-bold'>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value) }}
              placeholder='Enter password'
              className='block w-full border-gray-500 border-2 rounded-md pl-3 py-1 outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-200/60 hover:border-gray-600' />
          </div>

          <button className='p-2 w-full mt-3 font-semibold text-white bg-blue-400 rounded-md transition-colors hover:bg-blue-500 active:bg-blue-600'>Create</button>
          <p className='mb-4 text-center'>Already have an account ?
            <Link to="/login" className='text-blue-400 font-bold'> Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Signup
