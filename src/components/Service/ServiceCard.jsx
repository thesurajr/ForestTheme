import React from 'react'
import serviceData from "../../data/serviceData";

function ServiceCard() {
  return (
    <div className='w-full py-20'>
      <div className='w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-4'>
        {serviceData.map((itm)=>(
          <div key={itm.id} className='flex flex-col shadow-2xl border border-gray-200 rounded-sm overflow-hidden'>
            <div>
              <img src={itm.image} alt={itm.name} />
            </div>
            <div className='px-10 py-4'>
              <h1 className='font-bold text-xl mb-4'>{itm.name}</h1>
              <div className='w-10 h-1 bg-green-500/80 rounded-2xl mb-6'></div>
              <p className='text-gray-500 '>{itm.description}</p>
            </div>


          </div>
        ))}

      </div>
      
    </div>
  )
}

export default ServiceCard