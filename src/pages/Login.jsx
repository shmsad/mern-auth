import React, { useState } from 'react';
import axios from "axios";
import { data } from 'react-router-dom';

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState()


    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.log(`Email: ${email} Password: ${password}`)
        try {
            //backend call
            const { data } = await axios.post("http://localhost:7000/api/auth/login", {
                email,
                password
            });
            console.log(data)
            //Token local storage me save 
            localStorage.setItem("token", data.token);
            alert("Login successful");
            setMessage(`Login Successfull: Hello ${data.name}`);

        } catch (error) {
            console.error(error);
            setError("Invalid email or password");
        }
    }
    return (
        <div className='flex h-screen items-center justify-center bg-gray-100'>
            <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg'>
                <h2 className='text-2xl font-bold text-center mb-6 text-gray-700'>Login</h2>
                {message && (<div className='mb-4 text-center text-sm text-red-500'>{message}</div>)}
                <form onSubmit={handleSubmit} className='space-y-5'>
                    {/* Email */}
                    <div>
                        <label className='block mb-1 text-gray-600'>Email</label>
                        <input
                            type='email'
                            className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                            placeholder='Enter your email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    {/* Password */}
                    <div>
                        <label className='block mb-1 text-gray-600'>Password</label>
                        <input
                            type='password'
                            className='w-full px-4 py-2 border rounded-lg 
                        focus:outline-none focus:ring-2 focus:ring-blue-400'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {/* Button */}
                    <button
                        type='submit'
                        className='w-full bg-blue-500 rounded-lg py-2 text-white hover:bg-blue-600 transition'
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login