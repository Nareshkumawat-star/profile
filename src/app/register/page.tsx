'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { signIn } from 'next-auth/react'
function Registerpage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const result = await axios.post('/api/auth/register', {
        name, email, password
      })
      router.push("/")
      console.log(result)
    } catch (error) {

    }
  }
  return (

    <div className='min-h-screen flex items-center justify-center bg-black text-white px-4 py-10'>
      <div className='w-full max-w-md border-2 border-white rounded-2xl p-6 shadow-lg bg-gray-900'>

        <h1 className='text-2xl font-semibold text-center mb-4'>Register</h1>

        <form className='space-y-4' onSubmit={handleRegister}>

          <div>
            <label className='block mb-1 font-medium'>Name</label>
            <input
              type="text"
              placeholder='Enter Name'
              className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400'
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>

          <div>
            <label className='block mb-1 font-medium'>Email</label>
            <input
              type="text"
              placeholder='Enter Email'
              className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400'
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>

          <div>
            <label className='block mb-1 font-medium'>Password</label>
            <input
              type="password"
              placeholder='Enter Password'
              className='w-full border-b border-white py-2 px-1 bg-gray-900 text-white outline-none placeholder-gray-400'
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </div>

          <p className='text-sm text-center mt-1' onClick={() => router.push('/login')} >
            Already have an account ?
            <span className='text-blue-400 hover:underline cursor-pointer'> login</span>
          </p>

          <button className='w-full py-2 px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors'>
            Register
          </button>

        </form>

        <div className='flex items-center gap-[5px] justify-center my-3'>
          <hr className="flex-grow border-gray-500" />
          <span>OR</span>
          <hr className="flex-grow border-gray-500" />
        </div>

        <button className='w-full flex items-center justify-center gap-2 py-2 px-4 border border-gray-400 rounded-lg bg-white text-black hover:bg-gray-100 transition-colors' onClick={async () => {
          await signIn('google',{
           callbackUrl:'/'
          })
          router.push('/')
        }}>
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          <span>Sign Up With Google</span>
        </button>

      </div>
    </div>
  )

}

export default Registerpage;