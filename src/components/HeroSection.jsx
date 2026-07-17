import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { IoChevronBack } from "react-icons/io5";
import { IoChevronForward } from "react-icons/io5";
import handImg from "../assets/handImg.jpg"
import donation from "../assets/donation.png"
import Volunteer from "../assets/volunteer.png"
import Fundraise from "../assets/fundraise.png"


import "swiper/css";
import "swiper/css/navigation";

function HeroSection() {
    return (
        <div className='relative'>
            <div className='w-full relative'>
                <button className="prev-btn absolute left-2 top-20 lg:left-5 lg:top-1/2  z-20 w-6 h-6 lg:w-12 lg:h-12 rounded-full bg-black shadow-4xl text-white flex items-center justify-center hover:bg-green-700 transition-all">
                    <IoChevronBack size={24} />
                </button>
                <button className="next-btn absolute right-2 top-20 lg:right-5 lg:top-1/2  z-20 w-6 h-6 lg:w-12 lg:h-12 rounded-full bg-black shadow-4xl text-white flex items-center justify-center hover:bg-green-700 transition-all">
                    <IoChevronForward size={24} />
                </button>
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        prevEl: ".prev-btn",
                        nextEl: ".next-btn",
                    }}
                    spaceBetween={20}
                    slidesPerView={1}
                >
                    <SwiperSlide>
                        <div className='w-full flex flex-wrap text-white  bg-[#0F0F0F]'>
                            <div className='flex-1 pl-4 lg:pl-38 my-auto' >
                                <p className='font-extrabold text-green-500 lg:text-5xl mb-2 lg:mb-4'>SAVE THE WORLD</p>
                                <p className='capitalize tracking-wider text-sm lg:text-3xl mb-4'>Planting trees in your{<br />} surrounding</p>

                                <button className='bg-green-500 text-xs px-2 lg:px-4 lg:py-1 rounded-full '>Read More</button>
                            </div>
                            <div className='flex-1'>
                                <div className=' flex justify-start items-start'>
                                    <img className='w-full object-cover' src={handImg} alt="" />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                       <div>
                        card .....
                       </div>
                    </SwiperSlide>
                </Swiper>
            </div>
            <div className='flex flex-wrap justify-center items-center gap-4 mt-4 lg:mt-0 lg:gap-0 pb-15 lg:mt-[-150px]'>
                <div className='w-90 h-auto px-6 py-4 lg:py-15 flex flex-wrap flex-col justify-center items-center bg-white shadow-2xl z-10 '>
                    <div className='w-15 mb-4 '>
                        <img className='w-full object-cover' src= {donation} alt="donation" />
                    </div>
                    <h3 className='font-bold text-lg lg:text-2xl mb-4 '>Give Donation</h3>
                    <p className='text-xs lg:text-md text-gray-500 text-center'>Every donation drives our efforts to build sustainable communities, develop green energy solutions</p>
                </div>
                <div className='w-90 h-auto px-6 py-4 lg:py-15 flex flex-wrap flex-col justify-center items-center bg-green-400 rounded-2xl shadow-2xl z-10 '>
                    <div className='w-15 mb-4 '>
                        <img className='w-full object-cover' src= {Volunteer} alt="Volunteer" />
                    </div>
                    <h3 className='font-bold text-lg lg:text-2xl mb-4 text-white '>Become Volunteer</h3>
                    <p className='text-xs lg:text-md text-white text-center'>Every action you take contributes to reducing carbon footprints, promoting energy efficiency, and encouraging the use of clean</p>
                </div>
                <div className='w-90 h-auto px-6 py-4 lg:py-15 flex flex-wrap flex-col justify-center items-center bg-white shadow-2xl z-10 '>
                    <div className='w-15 mb-4 '>
                        <img className='w-full object-cover' src= {Fundraise} alt="Fundraise" />
                    </div>
                    <h3 className='font-bold text-lg lg:text-2xl mb-4 '>Quick Fundraise</h3>
                    <p className='text-xs lg:text-md text-gray-500 text-center'>Your donation directly supports community-based renewable projects, green infrastructure development</p>
                </div>
            </div>
        </div>

    )
}

export default HeroSection