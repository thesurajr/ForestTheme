import React from 'react'
import ExperianceImg from "../../assets/ExperianceImg.png"

function ExperiancedSection() {
    const skills = [
        {
            title: "Globalization Work",
            progress: 90,
        },
        {
            title: "Success Mission",
            progress: 80,
        },
        {
            title: "Volunteer Reached",
            progress: 70,
        },
    ];
    return (
        <div className='w-full py-10 bg-neutral-100 shadow-lg'>
            <div className='w-[80%] mx-auto flex flex-col lg:flex-row flex-wrap gap-4 justify-center items-center'>
                <div className='lg:w-150 flex-1 shadow-inset p-2 lg:p-10'>
                    <img className='w-full object-center object-cover' src={ExperianceImg} alt="ExperianceImg" />
                </div>
                <div className='flex flex-1 flex-col p-8'>
                    <h1 className='font-bold text-3xl text-black '>We Are Experianced</h1>
                    <div className="flex justify-start items-center mt-6">
                        <div className="w-12 h-1 rounded-full bg-green-500"></div>
                        <div className="flex gap-1 ml-2">
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        </div>
                    </div>
                    <div className="space-y-2 mt-10">
                        {skills.map((item) => (
                            <div key={item.title}>
                                {/* Title + Percentage */}
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-gray-600 text-base">
                                        {item.title}
                                    </h3>

                                    <span className="text-gray-500">
                                        {item.progress}%
                                    </span>
                                </div>

                                {/* Progress Bar */}
                                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-green-500 rounded-full"
                                        style={{ width: `${item.progress}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </div>
    )
}

export default ExperiancedSection