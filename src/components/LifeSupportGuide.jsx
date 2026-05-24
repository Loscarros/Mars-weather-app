const LifeSupportGuide = ({ city }) => {
    const dangerStyles = {
        Extreme: {
            text: "⚠ HIGH RISK ZONE",
            style:
                "bg-red-500/20 border-red-400 text-red-200 shadow-red-500/20"
        },
        High: {
            text: "⚠ Protective Gear Required",
            style:
                "bg-orange-500/20 border-orange-400 text-orange-200 shadow-orange-500/20"
        },
        Moderate: {
            text: "🟠 Moderate Outdoor Risk",
            style:
                "bg-yellow-500/20 border-yellow-400 text-yellow-100 shadow-yellow-500/20"
        },
        Low: {
            text: "✅ Safe For Exploration",
            style:
                "bg-green-500/20 border-green-400 text-green-100 shadow-green-500/20"
        }
    };
    return (
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 md:p-7 border border-white/20 shadow-2xl hover:border-cyan-400/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl md:text-3xl font-black">
                    🛡️ Life Support Guide
                </h2>
                <span className="px-3 py-1 rounded-full text-xs md:text-sm bg-white/10 border border-white/20">
                    {city.dustLevel} Dust
                </span>
            </div>
            <div className="space-y-4">
                {city.advisory.split(".").filter((st) => st.trim() !== "").map((st, index) => (
                        <div key={index}
                            className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all duration-300">
                            <p className="text-sm md:text-base leading-7 text-gray-200">
                                🚀 {st.trim()}.
                            </p>
                        </div>
                    ))}
            </div>
            <div className="mt-6">
                <div
                    className={`p-4 rounded-2xl border text-sm md:text-base font-semibold shadow-lg ${dangerStyles[city.dustLevel]?.style}`}>
                    {dangerStyles[city.dustLevel]?.text}
                </div>
            </div>
        </div>
    );
};

export default LifeSupportGuide;