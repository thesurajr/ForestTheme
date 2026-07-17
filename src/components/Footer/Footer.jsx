import React from 'react';
import { Link } from 'react-router-dom';
import brenoLogo from "../../assets/Breno Logo.png";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa6";

function Footer() {
    return (
        <div className='w-full pt-20 bg-slate-900'>
            
            <div className='w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20'>
                <div>
                    <div className='w-40 mb-10'>
                        <img className='w-full object-cover object-center bg-white ' src={brenoLogo} alt="Breno logo" />
                    </div>
                    <p className='text-gray-300 tracking-wide mb-10 '>Breno Is a Fully Responsive Green Energy Fund Raising Theme.</p>
                    <div className='flex flex-wrap gap-2 '>
                        <a className='p-3 rounded-lg shadow-md bg-green-500 text-white hover:text-blue-600 cursor-pointer' href="#"><FaFacebookF /></a>
                        <a className='p-3 rounded-lg shadow-md bg-green-500 text-white hover:text-blue-600 cursor-pointer' href="#"><FaTwitter /></a>
                        <a className='p-3 rounded-lg shadow-md bg-green-500 text-white hover:text-blue-600 cursor-pointer' href="#"><FaInstagram /></a>
                        <a className='p-3 rounded-lg shadow-md bg-green-500 text-white hover:text-blue-600 cursor-pointer' href="#"><FaLinkedinIn /></a>
                    </div>
                </div>
                <div>
                    <h1 className='text-white font-bold text-2xl mb-2'>Quick Links</h1>
                    <div className='w-10 h-1.5  bg-green-500 rounded-l-2xl mb-10'></div>
                    <div className='flex gap-8'>
                        <div className='flex flex-col'>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Home</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> About</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Services</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Portfolio</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> News</Link>
                        </div>
                        <div className='flex flex-col'>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Privacy Policy</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Appointment</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Careers</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Events</Link>
                            <Link to="#" className='text-gray-300 flex items-center hover:text-green-500 hover:border-b-2 hover:-translate-y-1 hover:transition duration-300 hover:scale-105 mb-4'><FaAngleRight className='text-green-500' /> Contact Us</Link>
                        </div>
                    </div>
                </div>
                <div>
                    <h1 className='text-white font-bold text-2xl mb-2'>Blog List</h1>
                    <div className='w-10 h-1.5  bg-green-500 rounded-l-2xl mb-10'></div>
                    <p className='text-gray-300 mb-4'>Technology Can Help Save Our Environment</p>
                    <p className=' text-green-500 text-sm font-semibold mb-4'>July 10, 2026</p>
                    <p className='text-gray-300 mb-4'>Cook Meals Without Cooking The Animals</p>
                    <p className=' text-green-500 text-sm font-semibold'>July 15, 2026</p>
                </div>
                <div>
                    <h1 className='text-white font-bold text-2xl mb-2'>Get In Touch</h1>
                    <div className='w-10 h-1.5  bg-green-500 rounded-l-2xl mb-10'></div>
                    <p className='text-gray-300 text-md mb-4'>If you Want to more information about us just enter your email</p>
                    <input type="text" placeholder='Email Address' className='bg-white outline-none px-8 py-2.5 rounded-md mb-4' />
                    <button className='px-8 py-3 rounded-full bg-green-500 text-white'>GO</button>

                </div>
            </div>
            <div className='w-full py-6 border-t-2 border-gray-700'>
                <p className='text-center text-white font-thin'>Copyrights © 2026 <span className='font-semibold text-green-500'>Breno  </span>Designed by <span className='font-semibold text-green-500'>Suraj</span></p>
            </div>
        </div>
    )
}

export default Footer