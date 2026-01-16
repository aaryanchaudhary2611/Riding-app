import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginDriver } from "../api/driverApi";
import { AuthContext } from "../context/AuthContext";

export default function DriverLogin() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = await loginDriver({ phone, password });
            login(token, "driver");
            navigate("/driver-dashboard");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
                
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Driver Login
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">

                    <input
                        type="text"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
                    >
                        Login
                    </button>
                </form>

            </div>
        </div>
    );
}
