import React from 'react'

function TeamCard({ team }) {
    return (
        <div className=' shadow-xl h-full w-full'>
            <div className='h-100 lg:h-130 py-5 px-4 rounded-sm flex items-end justify-center object-center object-cover'
                style={
                    {backgroundImage: `url(${team.image})`,
                    backgroundPosition:"center",
                    backgroundSize:"cover",
                    backgroundRepeat:"no-repeat"}}>

                <div className='w-full text-center bg-green-500/80 rounded-md py-2'>
                    <h1 className='text-white font-semibold text-xl'>{team.name}</h1>
                    <p className='text-xs  text-white'>{team.title}</p>
                </div>

            </div>
        </div>
    )
}

export default TeamCard