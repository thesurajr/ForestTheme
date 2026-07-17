import React from 'react'
import testimonialImg from "../assets/testimonialImg.jpg"
import TestimonialCard from './TestimonialCard'
import testimonialData from '../data/testimonialData'

function TestimonialSection() {
    return (
        <div className='w-full pb-10 lg:pb-0 lg:h-screen'
            style={{ backgroundImage: `url(${testimonialImg})`, }}>
            <div className='w-[80%] mx-auto pt-4 lg:pt-30'> 
                <h1 className='text-white font-bold text-lg lg:text-4xl'>Testimonials</h1>
                <div className="flex items-center mt-2 lg:mt-6 mb-5 lg:mb-20">
                    <div className="w-12 h-1 rounded-full bg-green-500"></div>
                    <div className="flex gap-1 ml-2">
                        <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        <div className="w-2 h-1 rounded-full bg-green-300"></div>
                    </div>
                </div>
                <div className='relative'>
                    {testimonialData.map((test)=>(
                        <TestimonialCard
                        key={Text.id}
                        test={test}
                        />

                    ))}
                </div>
            </div>


        </div>
    )
}

export default TestimonialSection