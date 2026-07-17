import React from 'react'
import OfferCard from './OfferCard'
import offerData from "../data/offerData";

function OfferSection() {
    return (
        <div className='w-full py-8 lg:py-20 lg:px-10 bg-neutral-200'>
            <div className='w-[80%] mx-auto'>
                <div className=' flex flex-col items-center '>
                    <h1 className='font-bold text-xl lg:text-3xl '>What We Offer</h1>
                    <div className="flex items-center mt-2 lg:mt-6">
                        <div className="w-12 h-1 rounded-full bg-green-500"></div>
                        <div className="flex gap-1 ml-2">
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        </div>
                    </div>
                    <p className='lg:w-160 text-center py-6 text-gray-500 text-md '>Our offerings are designed to meet diverse energy needs—whether it’s residential solar installations, commercial green energy systems, or industrial power optimization.</p>
                </div>

                {/* offer grid card */}
                <div className='relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 '>
                    {offerData.map((data) => (
                        <OfferCard
                            key={data.id}
                            data={data}
                        />
                    ))}


                </div>

            </div>
        </div>
    )
}

export default OfferSection