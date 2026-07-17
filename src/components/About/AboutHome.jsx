import React from 'react'
import aboutImg from "../../assets/aboutImg.jpg"
import { FaAccessibleIcon } from "react-icons/fa6";

function AboutHome() {
    return (
        <div className='w-full py-4 lg:py-0 lg:p-10'>
            <div className='w-[80%] mx-auto flex flex-col-reverse lg:flex-row gap-2 lg:gap-10'>
                <div className='lg:w-300 lg:h-100 '>
                    <img className='w-full h-full rounded-2xl overflow-hidden object-cover object-center' src={aboutImg} alt="" />
                </div>
                <div className='flex flex-col justify-center gap-8 p-2 lg:p-10 shadow-md '>
                    <div className=''>
                        <p className='text-green-500 font-semibold text-sm'>ABOUT US</p>
                        <h1 className='text-lg lg:text-4xl font-black tracking-wider'>We are Taking Small Steps to Make Earth Better Planet</h1>
                    </div>
                    <div>
                        <p className='text-gray-500 text-sm lg:text-lg'>From installing solar panels in rural areas to developing green infrastructure for cities, we ensure that every small effort contributes to global sustainability goals. Our team continuously researches and invests in green technology to minimize pollution</p>
                    </div>
                    <div className='text-xs lg:text-lg'>
                        <div className='flex items-center gap-3 '>
                            <FaAccessibleIcon className='text-green-500' />
                            <p className='text-gray-500'>Encourage energy efficiency, and promote environmental</p>
                        </div>
                        <div className='flex items-center gap-3 '>
                            <FaAccessibleIcon className='text-green-500' />
                            <p className='text-gray-500'>Local organizations, governments, and volunteers to expand eco-education</p>
                        </div>
                        <div className='flex items-center gap-3 '>
                            <FaAccessibleIcon className='text-green-500' />
                            <p className='text-gray-500'>Drive collective participation in building a sustainable energy future</p>
                        </div>

                    </div>
                </div>

            </div>


        </div>
    )
}

export default AboutHome