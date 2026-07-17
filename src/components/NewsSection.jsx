import React from 'react'
import newsData from '../data/newsData'
import NewsCard from './NewsCard'


function NewsSection() {
    return (
        <div className='w-full py-8 lg:py-20 lg:px-10 pb-20 bg-white'>
            <div className='w-[80%] mx-auto'>
                <div className=' flex flex-col items-center '>
                    <h1 className='font-bold text-3xl '>Latest News</h1>
                    <div className="flex items-center mt-2 lg:mt-6">
                        <div className="w-12 h-1 rounded-full bg-green-500"></div>
                        <div className="flex gap-1 ml-2">
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        </div>
                    </div>
                </div>

                {/* News grid card */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 '>
                    {newsData.map((news) => (
                        <NewsCard
                            key={news.id}
                            news={news}
                        />
                    ))}

                </div>

            </div>
            <div className=" flex justify-center items-center mt-6 pb-6">
                        <div className="w-6 h-2 rounded-full bg-green-500"></div>
                        <div className="flex gap-1 ml-2">
                            <div className="w-6 h-2 rounded-full bg-white border border-gray-300"></div>
                            
                        </div>
                    </div>
        </div>
    )
}

export default NewsSection