"use client";
import { Plus, Search } from 'lucide-react';
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import UserProfileMenu from '../UserProfileMenu';
import { authClient } from '@/lib/auth-client';

function Sidebar({user}) {
  const loggedInUser = authClient.getSession();
  if(loggedInUser){
    console.log(loggedInUser);
  }
  
  return (
    <div className="side-bar px-4! py-2! w-[18%] h-screen border-r flex flex-col justify-between items-start border-sidebar-accent bg-sidebar">
      <div className='flex flex-col'>
        <div className="logo">
          <Image
            src={"/logo.svg"}
            alt='Logo'
            width={100}
            height={100}
          />
        </div>
        <div className="new-chat-btn mt-8!">
          <Button className={"bg-primary w-full text-white py-1! rounded-sm"}>
            <Plus />
            New chat
          </Button>
        </div>
        <div className="search-for-history flex items-center gap-2 border sidebar-primary-foreground rounded-sm px-2! py-0.5! my-2!">
          <Search width={20} height={20} />
          <input type="text" placeholder='Search your chat...' className='w-full outline-0' />
        </div>

        <div className="user-chat h-full">
          <h2 className='text-center'>No chat yet</h2>
        </div>
      </div>

      <div className="user-info flex items-center justify-start gap-1 w-full">
         <UserProfileMenu user={user}/>
         <p className='text-[12px] font-semibold'>{user?.email}</p>
      </div>
    </div>
  )
}

export default Sidebar
