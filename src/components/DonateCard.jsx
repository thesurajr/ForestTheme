import React from "react";

function DonationCard({ item }) {
    

    return (
        
        <div
            className={`relative rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-2

      ${item.active
                    ? "bg-green-500 text-white border-green-500"
                    : "bg-white border-gray-200"
                }`}
        >
            {/* Corner Shape */}

            {item.active && (
                <div className="absolute top-0 right-0 w-36 h-36 bg-white/20 rounded-full translate-x-14 -translate-y-14"></div>
            )}

            <div className="p-2 lg:p-7 relative z-10">

                {/* Header */}

                <div className="flex gap-2 lg:gap-5">

                    <img
                        src={item.image}
                        alt=""
                        className="w-15 h-15 lg:w-20 lg:h-20 rounded object-cover"
                    />

                    <h2 className="text-xl lg:text-3xl font-bold lg:leading-9">
                        {item.title}
                    </h2>

                </div>

                {/* Description */}

                <p
                    className={`mt-2 lg:mt-6 leading-8 ${item.active ? "text-white/90" : "text-gray-500"
                        }`}
                >
                    {item.description}
                </p>

                {/* Progress */}

                <div
                    className={`w-full h-3 rounded-full mt-5 lg:mt-10 ${item.active ? "bg-white/40" : "bg-gray-200"
                        }`}
                >
                    <div
                        style={{ width: `${item.progress}%` }}
                        className={`h-full rounded-full ${item.active ? "bg-white" : "bg-green-500"
                            }`}
                    ></div>
                </div>

                {/* Amount */}

                <p className="mt-2 lg:mt-5">

                    <span className="font-bold">
                        ${item.donated.toLocaleString()}
                    </span>

                    <span
                        className={
                            item.active ? "text-white/80" : "text-gray-400"
                        }
                    >
                        {" "}
                        donated of{" "}
                    </span>

                    <span className="font-bold">
                        ${item.goal.toLocaleString()}
                    </span>

                    <span
                        className={
                            item.active ? "text-white/80" : "text-gray-400"
                        }
                    >
                        {" "}
                        goal
                    </span>

                </p>

                {/* Button */}

                <button
                    className={`mt-4 lg:mt-8 px-4 py-2 lg:px-9 lg:py-3 rounded-full font-bold transition

          ${item.active
                            ? "bg-black text-white hover:bg-gray-900"
                            : "bg-green-500 text-white hover:bg-green-700"
                        }`}
                >
                    DONATE
                </button>
            </div>
        </div>
    );
}

export default DonationCard;