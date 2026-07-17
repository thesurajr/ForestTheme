import React from 'react'
import AboutStatsBgImg from "../../assets/AboutStatsBgImage.jpg";
import stats1 from "../../assets/stats1.png"
import stats2 from "../../assets/stats2.png"
import stats3 from "../../assets/stats3.png"
import stats4 from "../../assets/stats4.png"

function AboutStats() {
    const AboutStats = [
        {
            id: 1,
            image: stats1,
            description: "Breno Green Energy creates eco-friendly solutions that reduce plastic pollution",
            title: "RECYCLING",
        },
        {
            id: 2,
            image: stats2,
            description: "Our initiatives emphasize organic farming, soil restoration",
            title: "ORGANIC",
        },
        {
            id: 3,
            image: stats3,
            description: "By integrating solar energy systems, wind power solutions, and energy-efficient",
            title: "ECO SYSTEM",
        },
        {
            id: 4,
            image: stats4,
            description: "Our initiatives leverage biological knowledge to protect wildlife habitats",
            title: "BIOLOGY",
        },
    ]
    return (

        <div className='relative  w-full  lg:my-10 flex flex-col flex-wrap items-center justify-start pt-30  bg-cover bg-center bg-no-repeat '
            style={{ backgroundImage: `url(${AboutStatsBgImg})` }}>
            <div className="absolute inset-0 bg-black/85"></div>
            <div className='relative z-10 flex flex-col items-center mb-15'>
                <h1 className='font-bold text-3xl text-white '>What we are Doing?</h1>
                <div className="flex items-center mt-6">
                    <div className="w-12 h-1 rounded-full bg-green-500"></div>
                    <div className="flex gap-1 ml-2">
                        <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        <div className="w-2 h-1 rounded-full bg-green-300"></div>
                    </div>
                </div>
            </div>

            <div className='w-[80%] relative z-10 mx-auto flex flex-wrap  justify-center items-center'>
                {AboutStats.map((stats) => (
                    <div key={stats.id}
                        className='flex flex-col justify-center items-center py-4 px-4'>
                        <img className='w-10 lg:w-15 brightness-100 grayscale lg:mb-4' src={stats.image} alt={stats.title} />
                        <h3 className='text-green-500 font-bold text-sm lg:text-lg lg:mb-4'>{stats.title}</h3>
                        <p className='font-bold text-white text-xs lg:text-base text-center'>{stats.description}</p>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default AboutStats