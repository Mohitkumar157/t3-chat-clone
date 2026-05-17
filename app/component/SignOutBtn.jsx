"use client"
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation';
import React from 'react'

function SignOutBtn() {
    const router = useRouter();
    const signOutHander = async () =>{
        await authClient.signOut();
        router.replace("/sign-in")
    }
  return (
   <button
   onClick= {signOutHander}
    className='border border-[#ccc] rounded-sm'>Sign Out</button>
  )
}

export default SignOutBtn
