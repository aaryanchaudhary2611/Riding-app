import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerDriver } from "../api/driverApi";

export default function DriverRegister() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [carNumber, setCarNumber] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await registerDriver({ name, phone, carNumber, password });
            navigate("/driver-login");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
                
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Driver Registration
                </h2>

                <form onSubmit={handleRegister} className="flex flex-col space-y-4">

                    <input
                        type="text"
                        placeholder="Driver Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="text"
                        placeholder="Car Number"
                        value={carNumber}
                        onChange={(e) => setCarNumber(e.target.value)}
                        required
                        className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        type="password"
                        placeholder="Create Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
                    >
                        Register
                    </button>
                </form>

            </div>
        </div>
    );
}
