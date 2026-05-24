import { useState } from "react";
import { Link } from "react-router-dom";
import data from "../data/db.json";

import CitySelector from "../components/CitySelector";
import Dashboard from "../components/Dashboard";
import LifeSupportGuide from "../components/LifeSupportGuide";

const Home = () => {

    const [cities, setCities] = useState(() => {

        const saved_data =
            JSON.parse(
                localStorage.getItem("Cities")
            ) || [];

        return saved_data.length > 0
            ? saved_data
            : data;
    });

    const [selectedCity, setSelectedCity] =
        useState(cities[0]);

    const [search, setSearch] =
        useState("");

    const filteredCities =
        cities.filter((city) =>
            city.name
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                ) ||
            city.region
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (

        <div
            className="min-h-screen text-white relative overflow-hidden transition-all duration-700"
            style={{
                backgroundColor:
                    selectedCity.theme
            }}
        >

            {/* Background Glow */}

            <div className="absolute w-72 h-72 md:w-[500px] md:h-[500px] bg-white/10 blur-3xl rounded-full -top-32 -left-32" />

            <div className="absolute w-72 h-72 md:w-[450px] md:h-[450px] bg-black/20 blur-3xl rounded-full bottom-[-120px] right-[-120px]" />

            {/* Overlay */}

            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />

            {/* Main Content */}

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-5 md:py-8">

                {/* Hero Section */}

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                    <div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">

                            🚀 Mars Colony
                            <span className="block text-white/80">
                                Weather System
                            </span>

                        </h1>

                        <p className="text-white/70 mt-3 text-sm sm:text-base max-w-2xl leading-7">

                            Real-time atmospheric monitoring,
                            environmental analysis, and
                            colony survival guidance for
                            futuristic Mars settlements.

                        </p>

                    </div>

                    <Link to="/input">

                        <button className="bg-white text-black px-6 py-4 rounded-2xl font-bold hover:scale-105 hover:bg-gray-200 transition-all duration-300 shadow-2xl w-full sm:w-fit">

                            ➕ Add Your City

                        </button>

                    </Link>

                </div>

                {/* Search Bar */}

                <div className="mt-8">

                    <div className="relative">

                        <input
                            type="text"
                            placeholder="🔍 Search Mars Colony or Region..."
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 pl-5 outline-none focus:border-cyan-400 transition-all duration-300 text-white placeholder:text-white/50"
                        />

                    </div>

                </div>

                {/* Stats */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

                    <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-4">

                        <p className="text-white/60 text-sm">
                            Total Colonies
                        </p>

                        <h2 className="text-3xl font-black mt-2">
                            {cities.length}
                        </h2>

                    </div>

                    <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-4">

                        <p className="text-white/60 text-sm">
                            Active Region
                        </p>

                        <h2 className="text-lg font-bold mt-2">
                            {selectedCity.region}
                        </h2>

                    </div>

                    <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-4">

                        <p className="text-white/60 text-sm">
                            Temperature
                        </p>

                        <h2 className="text-3xl font-black mt-2">
                            {selectedCity.temp}
                        </h2>

                    </div>

                    <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-4">

                        <p className="text-white/60 text-sm">
                            Dust Level
                        </p>

                        <h2 className="text-2xl font-black mt-2">
                            {selectedCity.dustLevel}
                        </h2>

                    </div>

                </div>

                {/* City Selector */}

                <CitySelector
                    cities={filteredCities}
                    setSelectedCity={
                        setSelectedCity
                    }
                />

                {/* Empty Search State */}

                {filteredCities.length === 0 && (

                    <div className="mt-8 bg-white/10 border border-white/15 backdrop-blur-xl rounded-3xl p-10 text-center">

                        <h2 className="text-2xl font-black">
                            🚫 No Colony Found
                        </h2>

                        <p className="text-white/70 mt-3">

                            Try searching with another
                            colony name or region.

                        </p>

                    </div>

                )}

                {/* Dashboard */}

                {filteredCities.length > 0 && (

                    <div className="grid xl:grid-cols-2 gap-6 mt-8">

                        <Dashboard
                            city={selectedCity}
                        />

                        <LifeSupportGuide
                            city={selectedCity}
                        />

                    </div>

                )}

            </div>

        </div>
    );
};

export default Home;