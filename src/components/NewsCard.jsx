import React from 'react'
import { Link } from 'react-router-dom'

function NewsCard({ news }) {
  return (
    <div className='shadow-xl'>
      <div className='relative rounded-t-2xl mb-8'>
        <img className='w-full h-full rounded-t-2xl object-cover object-center box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px;' src={news.image} alt={news.title} />
        <div className='absolute top-4 right-4 bg-green-500 p-2 rounded-b-full rounded-tr-full'>
          <p className='text-white w-20 lg:w-15 p-2'>{news.date}</p>
          </div>
      </div>
      
      <div className='ml-6 mb-10'>
        <h1 className=' word-wrap font-extrabold text-md lg:text-xl mb-4 '>{news.title}</h1>
        <Link to="#" className='uppercase cursor-pointer text-sm  text-green-500 font-bold'>Continue Reading</Link>
      </div>

    </div>
  )
}

export default NewsCard