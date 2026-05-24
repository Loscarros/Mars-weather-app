const CitySelector = ({ cities, setSelectedCity }) => {
    return (
        <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl md:text-3xl font-black">
                    🏙️ Mars Colonies
                </h2>
                <span className="text-sm text-white/70 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    {cities.length} Cities
                </span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
                {cities.map((city) => (
                    <button key={city.id}
                        onClick={() => setSelectedCity(city)}
                        className="group min-w-fit bg-white/10 border border-white/15 backdrop-blur-xl px-5 py-4 rounded-2xl hover:scale-105 hover:bg-white hover:text-black hover:border-white transition-all duration-300 cursor-pointer shadow-lg">
                        <div className="flex flex-col items-start">
                            <h3 className="font-bold text-sm md:text-base">
                                {city.name}
                            </h3>
                            <p className="text-xs opacity-70 mt-1 group-hover:opacity-100">
                                {city.region}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CitySelector;