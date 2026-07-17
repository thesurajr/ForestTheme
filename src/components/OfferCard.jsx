import React from 'react'


function OfferCard({data}) {
  return (
    <div className='relative px-8 py-10 flex justify-center items-center gap-4 bg-white rounded-xl overflow-hidden shadow-xl '>
        <div className="absolute top-0 right-0 w-0 h-0 border-l-20 border-l-transparent border-t-40 border-t-green-500"></div>
        <div>
            <img className='w-full' src={data.image} alt={data.title} />
        </div>
        <div>
            <h3 className='font-bold text-xl mb-2'>{data.title}</h3>
            <p className='text-gray-500 text-md'>{data.description}</p>
        </div>

    </div>
  )
}

export default OfferCard