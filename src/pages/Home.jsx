import React from 'react'
import { FaUserLock } from 'react-icons/fa6';
import { AiFillThunderbolt } from 'react-icons/ai';
import { FaMobileScreen } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';


function Home() {
  return (
    <>
    <div className="border-b border-neutral-100 py-3 sticky top-0 bg-white">
      <div className="max-w-4xl mx-auto flex justify-between">
      <Link to="/" className='text-lg font-semibold' >ClassConnect</Link>
      <div className="">
      <div className="">
        <header className='text-lg font-semibold hover:cursor-pointer'>
          <SignedOut>
            <SignInButton />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </header>
      </div>
    </div>

      </div>
    </div>


    <div className="w-[960px] bg-white rounded-xl px-5 mx-auto mt-5 flex align-center justify-center">
      <div className="mt-10">
         <h1 className="text-5xl font-semibold  ">Meet Smarter.</h1>
         <h1 className="text-5xl mt-4 font-semibold">Connect Faster.</h1>
         <p className="mt-4 text-xl text-neutral-600">Host secure meetings anytime, anywhere. Simple, fast and reliable.</p>
         <button className="mt-3 hover:cursor-pointer bg-[#0c3e45] px-3 py-2 rounded-xl text-white">Learn more</button>
      </div>
      <img src="https://plus.unsplash.com/premium_vector-1683141147347-c6aa70127df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D" alt="" className='w-[360px] h-[360px] object-contain' />
    </div>

    <div className="w-[960px] bg-white rounded-xl py-4 mx-auto mt-5 text-center ">
      <h1 className="text-3xl font-semibold  p-3">Why choose ClassConnect?</h1>
      <div className="flex justify-center gap-10 mt-3 mb-5 ">

        <div className=" px-2 py-3 rounded-xl">
          <div className="flex justify-center">
            <div><FaUserLock className="text-2xl text-[#31B3C5]" /></div>
          </div>
          
          <h1 className="mt-2 text-lg font-semibold">Secure Meetings</h1>
          <p className="text-neutral-600 mt-2">Your privacy is our privacy</p>
        </div>


        <div className=" px-2 py-3 rounded-xl">
          <div className="flex justify-center">
                <div><AiFillThunderbolt className="text-2xl text-[#31B3C5]" /></div>
          </div>
          <h1 className="mt-2 text-lg font-semibold">One-click Join</h1>
          <p className="text-neutral-600 mt-2">No complicated setups needed.</p>
        </div>

        <div className="px-2 py-3 rounded-xl">
          <div className="flex justify-center">
             <div><FaMobileScreen className="text-2xl text-[#31B3C5]" /></div>
          </div>
          <h1 className="mt-2 text-lg font-semibold">Works Everywhere</h1>
          <p className="text-neutral-600 mt-2">Join on desktop or mobile.</p>
        </div>
      </div>

    </div>

    <div className="flex mt-10 sticky botton-0 w-full justify-evenly bg-white py-3 gap-5 text-[#0c3e45]">
       <div className="">&copy; 2025 ClassConnect. All rights reserved.</div>
       <div className="flex gap-6 underline">
          <div className="">About</div>
          <div className="">Contact</div>
       </div>
       <div className="">Designed by Smrita das.</div>
    </div>
    </>
  )
}

export default Home
