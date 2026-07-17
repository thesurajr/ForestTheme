import React, { useState } from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import logo from "../../assets/Breno Logo.png"
import { GrMapLocation } from "react-icons/gr";
import { TfiFaceSmile } from "react-icons/tfi";
import { MdOutlineMailOutline } from "react-icons/md";
import { Menu, X } from "lucide-react";


function Topbar() {

    const [btnOpen, setBtnOpen] = useState(false);

    return (
        <>
            <div className='w-full'>
                {/* Topbar Top */}
                <div className=' md:flex w-full bg-green-500 text-white'>
                    <div className='md:w-[80%] mx-auto py-2.5 flex flex-row gap-4 lg:gap-0 justify-between' >
                        <div className='hidden md:flex'>
                            <p className='font-sans text-shadow-md'>Providing awesome since 2001 years</p>
                        </div>
                        <div className='flex pl-8 md:pl-0st gap-8 flex-wrap'>
                            <div className='flex flex-col lg:gap-2' >
                                <p className='font-sans text-shadow-md'>Have any question? </p>
                                <a className='font-sans text-shadow-md cursor-pointer' href='#'>+(528) 456-7592</a>
                            </div>
                            <div className='flex flex-wrap lg:gap-2 '>
                                <a className='p-2 text-white hover:text-blue-600 cursor-pointer' href="#"><FaFacebookF /></a>
                                <a className='p-2 text-white hover:text-blue-600 cursor-pointer' href="#"><FaTwitter /></a>
                                <a className='p-2 text-white hover:text-blue-600 cursor-pointer' href="#"><FaInstagram /></a>
                                <a className='p-2 text-white hover:text-blue-600 cursor-pointer' href="#"><FaLinkedinIn /></a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Topbar Bottom */}

                {/* mobile viewpoint */}

                <div className='lg:hidden flex justify-between items-center mx-10 py-4'>
                    {/* left */}
                    <div className='w-20'>
                        <img className='relative -left-1.25 w-full h-full object-cover' src={logo} alt="BRENO" />
                    </div>
                    {/* right */}
                    <div>
                        <button
                            className="lg:hidden"
                            onClick={() => setBtnOpen(!btnOpen)}
                        >
                            {
                                btnOpen
                                    ?
                                    <X />
                                    :
                                    <Menu />
                            }
                        </button>
                    </div>
                </div>

                {/* desktop viewpoint */}
                <div className='hidden w-[80%] mx-auto lg:flex justify-between py-4 border-b-gray-200 border-b flex-wrap'>
                    {/* left */}
                    <div className='w-30'>
                        <img className='relative -left-1.25 w-full h-full object-cover' src={logo} alt="BRENO" />
                    </div>
                    {/* right */}
                    <div className='flex flex-wrap items-center justify-center gap-5 mr-5'>
                        <div className='flex justify-center items-center gap-3'>
                            <div className='p-2 border-dashed border-2 rounded-lg rounded-br-none border-green-500'>
                                <GrMapLocation className='text-sm' />
                            </div>
                            <div>
                                <p className='font-bold text-md'>Main Office</p>
                                <p className='font-medium text-gray-700 text-xs '> 236 advice the good, CA</p>
                            </div>
                        </div>
                        <div className='flex justify-center items-center gap-3'>
                            <div className='p-2 border-dashed border-2 rounded-lg rounded-br-none border-green-500'>
                                <TfiFaceSmile className='text-sm' />
                            </div>
                            <div>
                                <p className='font-bold text-md'>Trusted By</p>
                                <p className='font-medium text-gray-700 text-xs '>200000 User</p>
                            </div>
                        </div>
                        <div className='flex justify-center items-center gap-3'>
                            <div className='p-2 border-dashed border-2 rounded-lg rounded-br-none border-green-500'>
                                <MdOutlineMailOutline className='text-sm' />
                            </div>
                            <div>
                                <p className='font-bold text-md'>Email</p>
                                <p className='font-medium text-gray-700 text-xs '> info@example.com</p>
                            </div>
                        </div>

                    </div>

                </div>
            </div >
            {btnOpen && (
                <div className='flex text-center items-center justify-center gap-2'>
                    <div className='flex flex-col justify-center items-center gap-2'>
                        <div className='p-2 border-dashed border-2 rounded-xl rounded-br-none border-green-500'>
                            <GrMapLocation className='text-2xl' />
                        </div>
                        <div className='px-2'>
                            <p className='font-bold text-sm'>Main Office</p>
                            <p className='font-medium text-wrap text-gray-700 text-xs '> 236 advice the good, CA</p>
                        </div>
                    </div>
                    <div className='flex  flex-col justify-center items-center gap-2'>
                        <div className='p-2 border-dashed border-2 rounded-xl rounded-br-none border-green-500'>
                            <TfiFaceSmile className='text-2xl' />
                        </div>
                        <div className='px-2'>
                            <p className='font-bold text-sm'>Trusted By</p>
                            <p className='font-medium text-gray-700 text-xs '>200000 User</p>
                        </div>
                    </div>
                    <div className='flex  flex-col justify-center items-center gap-2'>
                        <div className='p-2 border-dashed border-2 rounded-xl rounded-br-none border-green-500'>
                            <MdOutlineMailOutline className='text-2xl' />
                        </div>
                        <div className='px-2'>
                            <p className='font-bold text-sm'>Email</p>
                            <p className='font-medium text-gray-700 text-xs '> info@example.com</p>
                        </div>
                    </div>

                </div>
            )
            }
        </>
    )
}

export default Topbar