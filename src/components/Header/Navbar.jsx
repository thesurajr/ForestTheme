import React from 'react'
import { useState } from 'react';
import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
import { IoSearch } from "react-icons/io5";
import { Menu, X } from "lucide-react";


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className='flex justify-between items-center mx-10 pb-4'>
        <button
          className="lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >

          {
            isOpen
              ?
              <X />
              :
              <Menu />
          }

        </button>
        {/* mobile viewport */}
        <div className='md:hidden flex flex-wrap items-center justify-center gap-1'>
          <div className='flex justify-center items-center flex-wrap text-gray-500' >
            <input className='w-30 outline-none' type="text" placeholder='Search for...' />
            <IoSearch />
          </div>
          <div className='flex '>
            <button className=' uppercase text-xs font-semibold px-3 py-2 rounded-xs bg-green-500'>Donate</button>
          </div>
        </div>
      </div>

      <div className=' w-[80%] mx-auto lg:flex justify-between items-center flex-wrap'>
        {/* nav-left */}
        <div className=''>
          <ul className="hidden lg:flex flex-wrap gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-green-500 font-semibold"
                      : "text-black hover:text-green-500 font-semibold"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

        </div>
        {/* nav-right */}
        <div className='hidden lg:flex items-center justify-center gap-4 flex-wrap'>
          <div className='flex justify-center items-center py-2 text-gray-500 ' >
            <input className='outline-none' type="text" placeholder='Search for...' />
            <IoSearch />
          </div>
          <div className='flex '>
            <button className=' uppercase text-sm font-semibold p-4 bg-green-500'>Donate</button>
          </div>
        </div>
      </div>
      {
        isOpen && (

          <div className=''>

            <ul className="md:hidden flex flex-wrap gap-4 mx-10">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive
                        ? "text-green-500 font-semibold"
                        : "text-black hover:text-green-500 font-semibold"
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

          </div>

        )
      }
    </>
  )
}

export default Navbar