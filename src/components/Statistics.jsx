import React from 'react'
import solarImage from "../assets/solarImage.jpg"
import icon1 from "../assets/icon1.png"
import icon2 from "../assets/icon2.png"
import icon3 from "../assets/icon3.png"
import icon4 from "../assets/icon4.png"

function Statistics() {
    const stats=[
         {
    id: 1,
    image: icon1,
    number: "20403+",
    title: "Tree Saved",
  },
  {
    id: 2,
    image: icon2,
    number: "4695+",
    title: "Animal Saved",
  },
  {
    id: 3,
    image: icon3,
    number: "3235+",
    title: "Solar Inastalled",
  },
  {
    id: 4,
    image: icon4,
    number: "6452+",
    title: "Water Resources",
  },
    ]

    return (
        <div className='relative w-full h-80 lg:my-10 flex flex-wrap items-center justify-center  bg-cover bg-center bg-no-repeat '
            style={{ backgroundImage: `url(${solarImage})` }}>
                <div className="absolute inset-0 bg-black/75"></div>
                <div className='relative z-10 w-[80%] mx-auto flex flex-wrap justify-center items-center'>
                    {stats.map((items) => (
                        <div key={items.id} 
                        className='flex flex-col justify-center items-center py-4 px-8'>
                            <img className='w-10 lg:w-15 brightness-100 grayscale lg:mb-4' src={items.image} alt={items.title} />
                            <p className='text-green-500 font-bold text-lg lg:text-5xl lg:mb-4'>{items.number}</p>
                            <h3 className='font-bold text-white text-xs lg:text-md'>{items.title}</h3>
                        </div>
                    ))}

                </div>
            


        </div>
    )
}

export default Statistics