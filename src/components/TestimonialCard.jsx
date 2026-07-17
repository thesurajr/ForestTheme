import React from 'react'

function TestimonialCard({ test }) {
    return (
        <div className='relative px-10 py-15 bg-white rounded-xl lg:w-130 overflow-hidden '>
            <div className="absolute top-0 left-0 w-24 h-8 bg-green-500 rounded-br-3xl border-t-4 border-l-4 border-transparent"></div>
            <div className="absolute bottom-0 right-0 w-24 h-8 bg-green-500 rounded-tl-3xl border-t-4 border-l-4 border-transparent"></div>
            <div className='flex gap-2 items-center mb-6'>
                <div className='w-15 rounded-full overflow-hidden'>
                    <img className='w-full' src={test.image} alt={test.name} />
                </div>
                <div>
                    <h3 className='text-green-500'>{test.name}</h3>
                    <p className='text-gray-500'>{test.title}</p>
                </div>

            </div>
            <div className='p-2'>
                <p className='text-gray-500 text-wrap'>{test.description}</p>
            </div>
        </div>
    )
}

export default TestimonialCard