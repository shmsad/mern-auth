import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            //Backend call
            const { data } = await axios.post("http://localhost:7000/api/auth/register", {
                name,
                email,
                password,
            });

            //token ko localstorage me save krna
            localStorage.setItem("token", data.token);
            setMessage("Registration successfull");
            // navigate user to login page
            navigate("/login");
            //form reset
            setName("");
            setEmail("");
            setPassword("");
        } catch (error) {
            setMessage(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-100'>
            <div className='bg-white shadow-lg rounded-2xl p-8 w-full max-w-md'>
                <h2 className='text-2xl font-bold text-center mb-6 text-gray-800'>Register</h2>
                {message && (<div className='mb-4 text-center text-sm text-red-500'>{message}</div>)}
                <form onSubmit={handleRegister} className='space-y-4'>
                    <input type="text"
                        placeholder='Name'
                        className='w-full px-2 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <input type="email" placeholder='Email'
                        className='w-full px-2 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input type="password" placeholder='Password'
                        className='w-full px-2 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        type='submit'
                        className='w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200'
                    >Register</button>
                </form>
            </div>
        </div>
    )
}

export default Register