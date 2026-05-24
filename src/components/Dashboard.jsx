const Dashboard = ({ city }) => {
    const dustColors = {
        Low: "text-green-300 bg-green-500/20 border-green-400/30",
        Moderate: "text-yellow-200 bg-yellow-500/20 border-yellow-400/30",
        High: "text-orange-200 bg-orange-500/20 border-orange-400/30",
        Extreme: "text-red-200 bg-red-500/20 border-red-400/30"
    };
    return (
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 md:p-7 border border-white/20 shadow-2xl hover:border-cyan-400/30 transition-all duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
                <div>
                    <h2 className="text-3xl md:text-4xl font-black">
                        {city.name}
                    </h2>
                    <p className="text-gray-300 mt-1 text-sm md:text-base">
                        🚀 Mars Colony Monitoring Dashboard
                    </p>
                </div>
                <div className={`px-10 py-2 rounded-full flex flex-row align-middle border text-sm font-semibold w-fit ${dustColors[city.dustLevel]}`}>
                    {city.dustLevel} Dust
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                    <p className="text-gray-400 text-sm mb-2">
                        🌍 Colony Name
                    </p>
                    <h3 className="text-xl font-bold">
                        {city.name}
                    </h3>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                    <p className="text-gray-400 text-sm mb-2">
                        🛰️ Region
                    </p>
                    <h3 className="text-xl font-bold">
                        {city.region}
                    </h3>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                    <p className="text-gray-400 text-sm mb-2">
                        🌡️ Temperature
                    </p>
                    <h3 className="text-3xl font-black">
                        {city.temp}
                    </h3>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
                    <p className="text-gray-400 text-sm mb-2">
                        🌪️ Atmospheric Dust
                    </p>
                    <h3 className="text-2xl font-bold">
                        {city.dustLevel}
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;