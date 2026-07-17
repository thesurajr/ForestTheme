import React from 'react'
import aboutBg from "../../assets/aboutBackground.jpg"
import { FaPlusCircle } from "react-icons/fa";
import plantOffice from "../../assets/plantOffice.jpg";

function AboutTop() {
  return (
    <div >
      <div className='relative'>
        <div style={
          {
            backgroundImage: `URL(${aboutBg})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat"
          }
        }
          className=' w-full h-40 lg:h-100 flex justify-center items-center object-cover object-center'>
          <div className="absolute inset-0 bg-black/75"></div>
          <h1 className='text-white z-10 font-bold text-2xl'>About</h1>
        </div>
      </div>

      <div className='w-full px-10 py-10'>
        <div className='lg:w-[80%] mx-auto '>
          <div className='lg:w-[70%] flex flex-col justify-center gap-8 p-4 lg:p-10 shadow-sm '>
            <div className=''>
              <p className='text-green-500 font-semibold text-sm'>ABOUT US</p>
              <h1 className='text-lg lg:text-4xl font-black tracking-wider'>We are Taking Small Steps to Make Earth Better Planet</h1>
            </div>
            <div className="flex items-center mt-2 lg:mt-6">
              <div className="w-12 h-1 rounded-full bg-green-500"></div>
              <div className="flex gap-1 ml-2">
                <div className="w-2 h-1 rounded-full bg-green-300"></div>
                <div className="w-2 h-1 rounded-full bg-green-300"></div>
              </div>
            </div>
            <div>
              <p className='text-gray-500 text-sm lg:text-lg mb-4'>Our initiatives focus on practical, impactful steps such as planting trees,   protecting rivers, promoting recycling, and educating communities on sustainable practices.</p>
              <p className='text-gray-500 text-sm lg:text-lg'>By combining green technology with community awareness, Breno Green Energy ensures that every project, no matter how small, contributes to a cleaner, greener environment. These incremental actions collectively combat climate change and support biodiversity preservation.</p>
            </div>
            <div className='text-xs lg:text-lg'>
              <div className='flex items-center gap-3 '>
                <FaPlusCircle className='text-green-500' />
                <p className='text-gray-500'>Protect and enhance environment for future generations.</p>
              </div>
              <div className='flex items-center gap-3 '>
                <FaPlusCircle className='text-green-500' />
                <p className='text-gray-500'>Ecosystems are imperative to maintaining a healthy planet.</p>
              </div>


            </div>
            <div className='flex gap-2 lg:gap-8'>
              <button className='uppercase text-xs text-white bg-green-500 px-4 py-3 lg:px-4 lg:py-2 rounded-full border-2 hover:bg-white hover:text-black cursor-pointer hover:scale-105 hover:transition duration-500 ' >More Details</button>
              <button className='uppercase text-xs text-black bg-white px-4 py-3 lg:px-4 lg:py-2 rounded-full border-2 hover:bg-green-500 hover:text-white cursor-pointer hover:scale-105 hover:transition duration-500 '>Watch Video</button>
            </div>
            <div className='relative   lg:w-[80%] '>
              <img className='w-full z-3  object-cover object-center' src={plantOffice} alt="plantOffice" />
              <div className='absolute -bottom-3 -right-3 -z-2  w-20 h-20 bg-green-500 '></div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default AboutTop