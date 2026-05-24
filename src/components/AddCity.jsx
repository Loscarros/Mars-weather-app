import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";

const AddCity = () => {
    const [unit, setUnit] = useState("°C");
    const [formData, setFormData] = useState({
        id: "",
        name: "",
        region: "",
        temp: "",
        dustLevel: "",
        advisory: "",
        theme: ""
    });
    const generateHex = () => {
        const chars = "0123456789ABCDEF";
        let color = "#";
        for (let i = 0; i < 6; i++) {
            color += chars[Math.floor(Math.random() * 16)];
        }
        setFormData({ ...formData, theme: color });
    };
    const handleChange = (e) => {
        if (e.target.name !== "temp") {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
        else {
            setFormData({ ...formData, [e.target.name]: e.target.value.toString() + unit });
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const new_city = { ...formData, id: formData.name.toLowerCase().replaceAll(" ", "-") };
        const new_data = JSON.parse(localStorage.getItem("Cities")) || [];
        new_data.push(new_city);
        localStorage.setItem("Cities", JSON.stringify(new_data));
        alert("City Added Successfully");
    };
    return (
        <div className="min-h-screen bg-black text-white px-4 py-5 flex items-center justify-center relative overflow-hidden">
            <div className="absolute w-60 h-60 md:w-96 md:h-96 bg-cyan-500/20 blur-3xl rounded-full -top-20 -left-20" />
            <div className="absolute w-60 h-60 md:w-80 md:h-80 bg-pink-500/20 blur-3xl rounded-full -bottom-20 -right-20" />
            <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 md:p-7 shadow-2xl relative z-10">
                <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
                    ➕ Add Mars City
                </h1>
                <p className="text-gray-300 text-sm mt-1 mb-5">
                    Register a new Mars colony
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <input
                            type="text"
                            name="name"
                            required
                            onChange={handleChange}
                            className="peer w-full p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-cyan-400 text-sm" />
                        <label className="absolute left-4 top-4 text-gray-400 text-sm pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-cyan-400 peer-focus:text-xs peer-valid:-top-2 peer-valid:text-xs bg-slate-900 px-2 rounded">
                            City Name
                        </label>
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            name="region"
                            required
                            onChange={handleChange}
                            className="peer w-full p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-pink-400 text-sm" />
                        <label className="absolute left-4 top-4 text-gray-400 text-sm pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-pink-400 peer-focus:text-xs peer-valid:-top-2 peer-valid:text-xs bg-slate-900 px-2 rounded">
                            Region
                        </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative">
                            <input
                                type="number"
                                name="temp"
                                required
                                onChange={handleChange}
                                className="peer w-full p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-400 text-sm" />
                            <label className="absolute left-4 top-4 text-gray-400 text-sm pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-orange-400 peer-focus:text-xs peer-valid:-top-2 peer-valid:text-xs bg-slate-900 px-2 rounded">
                                Temperature
                            </label>
                        </div>
                        <select
                            value={unit}
                            onChange={(e) => setUnit(e.target.value)}
                            className="p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-orange-400 text-sm" >
                            <option className="bg-black">°C</option>
                            <option className="bg-black">°F</option>
                            <option className="bg-black">K</option>
                        </select>
                    </div>
                    <select
                        name="dustLevel"
                        onChange={handleChange}
                        className="w-full p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-red-400 text-sm">
                        <option className="bg-black">Select Dust Level</option>
                        <option className="bg-black">Low</option>
                        <option className="bg-black">Moderate</option>
                        <option className="bg-black">High</option>
                        <option className="bg-black">Extreme</option>
                    </select>
                    <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="text"
                                name="theme"
                                value={formData.theme}
                                onChange={handleChange}
                                placeholder="Theme Color"
                                className="flex-1 p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-green-400 text-sm" />
                            <button type="button"
                                onClick={generateHex}
                                className="px-5 py-3 rounded-xl bg-green-500 hover:bg-green-600 transition font-semibold text-sm" >
                                Random
                            </button>
                        </div>
                        <div
                            className="h-12 rounded-xl border border-white/20"
                            style={{
                                backgroundColor: formData.theme
                            }}
                        />
                    </div>
                    <div className="relative">
                        <textarea
                            name="advisory"
                            rows="3"
                            required
                            onChange={handleChange}
                            className="peer w-full p-4 rounded-xl bg-white/10 border border-white/20 outline-none focus:border-cyan-400 resize-none text-sm" />
                        <label className="absolute left-4 top-4 text-gray-400 text-sm pointer-events-none transition-all peer-focus:-top-2 peer-focus:text-cyan-400 peer-focus:text-xs peer-valid:-top-2 peer-valid:text-xs bg-slate-900 px-2 rounded">
                            Advisory
                        </label>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-white text-black py-3 rounded-xl font-bold hover:scale-[1.01] transition text-sm">
                        🚀 Add City
                    </button>
                </form>
                <Link to="/">
                    <button className="mt-3 w-full border border-white/20 bg-white/5 py-3 rounded-xl hover:bg-white hover:text-black transition font-semibold text-sm">
                        ← Back To Dashboard
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default AddCity;