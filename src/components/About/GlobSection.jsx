import React from 'react'
import globHandImg from "../../assets/globHandImg.png"
import { FaAccessibleIcon } from "react-icons/fa6";

function GlobSection() {
    return (
        <div className='w-full'>
            <div className='w-[80%] mx-auto flex flex-col lg:flex-row flex-wrap'>
                <div className='relative -z-3 after:absolute lg:after:top-30 after:left-7 lg:after:left-26 after:w-0.5 after:h-[56%] after:bg-green-500 flex flex-1 flex-col items-center justify-center gap-2 lg:gap-10  lg:pl-20 py-10'>
                    <div className='z-5 flex items-center justify-center '>
                        <div className='p-4 bg-neutral-300'>
                            <FaAccessibleIcon className='text-green-500 text-2xl' />
                        </div>
                        <div className='flex flex-col gap-4 px-12'>
                            <h1 className='font-bold text-lg'>01 Jan 2017</h1>
                            <p className='text-gray-500 text-sm'>Breno Green Energy ensures that natural processes are respected while renewable energy solutions</p>
                        </div>
                    </div>
                    <div className='z-5 flex items-center justify-center '>
                        <div className='p-4 bg-neutral-300 rounded-full'>
                            <FaAccessibleIcon className='text-green-500 text-2xl' />
                        </div>
                        <div className='flex flex-col gap-4 px-12'>
                            <h1 className='font-bold text-lg'>01 Jan 2017</h1>
                            <p className='text-gray-500 text-sm'>Breno Green Energy ensures that natural processes are respected while renewable energy solutions</p>
                        </div>
                    </div>
                    <div className='z-5 flex items-center justify-center '>
                        <div className='p-4 bg-neutral-300'>
                            <FaAccessibleIcon className='text-green-500 text-2xl' />
                        </div>
                        <div className='flex flex-col gap-4 px-12'>
                            <h1 className='font-bold text-lg'>01 Jan 2017</h1>
                            <p className='text-gray-500 text-sm'>Breno Green Energy ensures that natural processes are respected while renewable energy solutions</p>
                        </div>
                    </div>

                </div>
                <div className='flex flex-1 items-end lg:pt-20'>
                    <div className='lg:w-100'>
                        <img className='w-full object-center object-cover' src={globHandImg} alt="globHandImg" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GlobSection