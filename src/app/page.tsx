'use client'
import React from 'react'

import { signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { HiPencil } from 'react-icons/hi'
import Image from 'next/image'

import { userDataContext } from '@/context/UserContext'
import { useContext } from 'react'

function page() {
  const [loading, setloading] = useState(false)
  const router = useRouter()
  const userData = useContext(userDataContext)

  const handlesignout = async () => {
    setloading(true)
    try {
      await signOut({
        callbackUrl: "/login"
      })
      setloading(false)
    } catch (error) {

    }
  }

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-black text-white px-4 '>
      {userData?.user &&
        <div className='w-full max-w-md border-2 border-white rounded-2xl p-8 shadow-lg text-center relative flex flex-col items-center'>
          <HiPencil size={22} color='white' className='absolute right-[20px] top-[20px] cursor-pointer' onClick={() => router.push("/edit")} />
          {userData.user.image && <div className='relative w-[200px] h-[200px] rounded-full border-2 border-white overflow-hidden'>
            <Image src={userData.user.image} fill alt='userImage' />
          </div>}
          <h1 className='text-2xl font-semibold my-4'>Welcome, {userData.user.name}</h1>
          <button className='w-full py-2 px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors' onClick={handlesignout}>Sign Out</button>
        </div>}
      {!userData?.user && <div className='text-white text-2xl'>Loading...</div>}

    </div>
  )
}

export default page