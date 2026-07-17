import React from 'react'
import serviceBg from "../../assets/aboutBackground.jpg"

function ServiceTop() {
  return (
    <div className='relative'>
      <div style={
        {
          backgroundImage: `URL(${serviceBg})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat"
        }
      }
        className=' w-full h-40 lg:h-100 flex justify-center items-center object-cover object-center'>
        <div className="absolute inset-0 bg-black/75"></div>
        <h1 className='text-white z-10 font-bold text-2xl'>Services</h1>
      </div>
    </div>
  )
}

export default ServiceTop