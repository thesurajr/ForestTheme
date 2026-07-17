import React from 'react'

function EventCard({event}) {
    
    return (
        <div className='rounded-lg overflow-hidden shadow-md border border-gray-300 '>
            <div className='h-60 object-center object-cover overflow-hidden'>
                <img className='w-full h-full' src={event.image} alt={event.title} />
            </div>
            <div className='flex justify-between px-3 py-2.5 bg-green-500 text-white text-sm mb-5'>
                <p>{event.date}</p>
                <p>{event.time}</p>
            </div>
            <div className='px-10'>
                <h1 className='font-bold text-xl mb-2'>{event.title}</h1>
                <button className='font-medium text-xs text-green-500 mb-8'>READ MORE</button>
            </div>

        </div>
    )
}

export default EventCard