import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const LoginPage = () => {
    const navigate = useNavigate();
    const [inputValue, setInputValue] = useState({
        email: "",
        password: "",
    });
    const { email, password } = inputValue;
    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleError = (err) =>
        toast.error(err, {
            position: "bottom-left",
        });
    const handleSuccess = (msg) =>
        toast.success(msg, {
            position: "bottom-left",
        });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(
                "https://zerodha-2-t3wg.onrender.com/login",
                {
                    ...inputValue,
                },
                { withCredentials: true }
            );
            console.log(data);
            const { success, message } = data;
            if (success) {
                handleSuccess(message);
                setTimeout(() => {
                    window.location.href = "https://zerodha-3-2lx3.onrender.com";
                }, 1000);
            } else {
                handleError(message);
            }
        } catch (error) {
            console.log(error);
        }
        setInputValue({
            ...inputValue,
            email: "",
            password: "",
        });
    };

    return (
        <div className="mt-30 flex justify-center items-center ">
            <div className=" w-80 bg-gray-50 rounded-2xl px-5 py-5 ">
                <h2 className="text-2xl font-medium mb-4 text-center">Login Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col mb-3">
                        <label htmlFor="email" className="font-medium py-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            placeholder="Enter your email"
                            onChange={handleOnChange}
                            className="border-2 border-gray-400 px-2 py-1 w-70 rounded required"
                        />
                    </div>
                    <div className="flex flex-col mb-3">
                        <label htmlFor="password" className="font-medium py-2">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            placeholder="Enter your password"
                            onChange={handleOnChange}
                            className="border-2 border-gray-400 px-2 py-1 w-70 rounded required"
                        />
                    </div>
                    <button type="submit" className='px-6 py-2 text-md font-medium  text-white  bg-[#387ED1] my-6 rounded'>Login</button>

                    <div>
                        Already have an account? <Link to={"/signup"} className="text-blue-600">SignUp</Link>
                    </div>
                </form>
                <ToastContainer />
            </div>
        </div>

    );
};

export default LoginPage