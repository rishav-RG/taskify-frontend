import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login = () => {

  const [formErrors, setFormErrors] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigateTo = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setFormErrors([]);

    try {
      const response = await axios.post("http://localhost:4003/user/login", {
        email,
        password
      }, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json"
        }
      })
      console.log(response.data);
      localStorage.setItem("jwt", response.data.token);
      navigateTo("/");
      toast.success("Login Successful");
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
      toast.error("User Login failed");
    }

  }

  return (
    <div className='flex h-screen justify-center items-center bg-gray-300'>
      <div className='max-w-md p-8 bg-sky-100 rounded-lg shadow-lg'>
        <h2 className='text-2xl font-bold'>Login to <span className='text-blue-400'>TASKIFY</span></h2>

        <form onSubmit={handleLogin}>

          {
            formErrors.length > 0 && (
              <div>
                {formErrors.map((err, idx) => (
                  <p key={idx} className='mt-4 rounded-md border border-red-300 bg-red-100 p-3'>
                    {err}
                  </p>
                ))}
              </div>
            )
          }
          <div className='mb-4 mt-4'>
            <label htmlFor="" className='block font-bold'>Email</label>
            <input
              type="text"
              placeholder='Enter email'
              onChange={(e) => setEmail(e.target.value)}
              className='block w-full border-gray-500 border-2 rounded-md pl-3' />
          </div>

          <div className='mb-4'>
            <label htmlFor="" className='block font-bold'>Password</label>
            <input
              type="password"
              placeholder='Enter password'
              onChange={(e) => setPassword(e.target.value)}
              className='block w-full border-gray-500 border-2 rounded-md pl-3' />
          </div>

          <button
            type='submit'
            className='p-1 w-full mt-3 font-semibold text-white bg-blue-400 rounded-md'>
            Login
          </button>
          <p className='mb-4 text-center'>Don't have an account ?
            <Link to="/signup" className='text-blue-400 font-bold'> Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
