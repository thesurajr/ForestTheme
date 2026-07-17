import React from 'react'
import client1 from "../../assets/client1.png"
import client2 from "../../assets/client2.png"
import client3 from "../../assets/client3.png"
import client4 from "../../assets/client4.png"
import client5 from "../../assets/client5.png"
import client6 from "../../assets/client6.png"

function ClientSection() {
  return (
    <div className='w-full bg-neutral-100 pb-4'>
        <div className="w-[80%] mx-auto grid grid-cols-3 lg:grid-cols-6 gap-4 py-4 ">
            <div className='w-full px-4'><img className='w-full' src={client1} alt="client image" /></div>
            <div className='w-full px-4'><img className='w-full' src={client2} alt="client image" /></div>
            <div className='w-full px-4'><img className='w-full' src={client3} alt="client image" /></div>
            <div className='w-full px-4'><img className='w-full' src={client4} alt="client image" /></div>
            <div className='w-full px-4'><img className='w-full' src={client5} alt="client image" /></div>
            <div className='w-full px-4'><img className='w-full' src={client6} alt="client image" /></div>
        </div>
        
    </div>
  )
}

export default ClientSection