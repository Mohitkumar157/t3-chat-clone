"use client"
import React, { useState } from 'react'
import Image from "next/image"
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { Spinner } from '@/components/ui/spinner'
import { redirect } from 'next/dist/server/api-utils'

 function page() {
  const [gitLoading , setGitLoading] = useState(false);
  const [googleLoading , setGoogleLoading] = useState(false);
   const session = authClient.getSession();
    if(!session){
      redirect ("/login")
    }
    console.log(session);
    
  return (
    <div className='w-full h-screen flex-col flex justify-center items-center'>
      <div className='flex items-center gap-1'>
        <h1 className='text-2xl font-extrabold'>Welcome to</h1>
        <Image
          src={"/logo.svg"}
          width={140}
          height={140}
          alt='logo'
        />
        
      </div>
      <p className='my-2!'>Sign in below (we'll increase your message limits if you do )</p>
      <div className='btn-group flex flex-col gap-1'>
        <Button
          onClick={() => {
            setGitLoading(true);
            authClient.signIn.social({
              provider: "github",
              callbackURL : "/",
              onSuccess : () => {
                setGitLoading(false);
              }
            });
          }}
          variant='default'
          className="px-6! py-2! rounded-md text-[12px] cursor-pointer">
          {gitLoading ? <Spinner /> : <Image
            src={"/github.svg"}
            alt='github-logo'
            width={20}
            height={20}
            className='object-cover'
          />}
          Sign in with Github
        </Button>

        <Button
          onClick = {() => {
            setGoogleLoading(true);
            authClient.signIn.social({
            provider : "google",
            callbackURL : "/",
            onSuccess : () => setGoogleLoading(false)
          
          })
          }}
          variant='default'
          className="px-6! py-2! rounded-md text-[12px] cursor-pointer">
          {googleLoading ? <Spinner /> : <Image
            src={"/github.svg"}
            alt='github-logo'
            width={20}
            height={20}
            className='object-cover'
          />}
          Sign in with Google
        </Button>
      </div>
    </div>
  )
}

export default page