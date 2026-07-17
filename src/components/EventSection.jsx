import React from 'react'
import EventCard from './EventCard'
import eventData from '../data/eventData'

function EventSection() {
  return (
   <div className='w-full py-8 lg:py-20 lg:px-10 bg-white'>
            <div className='w-[80%] mx-auto'>
                <div className=' flex flex-col items-center '>
                    <h1 className='font-bold text-3xl '>Upcomming Events</h1>
                    <div className="flex items-center mt-6">
                        <div className="w-12 h-1 rounded-full bg-green-500"></div>
                        <div className="flex gap-1 ml-2">
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        </div>
                    </div>
                </div>

                {/* Event grid card */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 '>
                  {eventData.map((event)=>(
                    <EventCard 
                    key={event.id}
                    event={event}
                    />
                  ))}

                </div>

            </div>
        </div>
  )
}

export default EventSection