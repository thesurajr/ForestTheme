import React from 'react'
import TeamCard from './TeamCard'
import teamsData from "../../data/teamData"

function TeamSection() {
    return (
        <div className='w-full bg-neutral-100 py-10'>
            <div className='w-[80%] mx-auto'>
                <div className=' flex flex-col items-center '>
                    <h1 className='font-bold text-3xl mt-10 '>Our Team</h1>
                    <div className="flex items-center mt-6">
                        <div className="w-12 h-1 rounded-full bg-green-500"></div>
                        <div className="flex gap-1 ml-2">
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                            <div className="w-2 h-1 rounded-full bg-green-300"></div>
                        </div>
                    </div>
                </div>

                {/* teams grid card */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 '>
                    {teamsData.map((team) => (
                        <TeamCard
                            key={team.id}
                            team={team}
                        />
                    ))}

                </div>
            </div>
        </div>
    )
}

export default TeamSection