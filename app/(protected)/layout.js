
import React from 'react'
import Sidebar from "../component/layout/Sidebar"
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import Header from '../component/layout/Header'
async function layout({ children }) {
  const activeUser = await auth.api.getSession({
    headers: await headers()
  })
  console.log(activeUser.user);

  return (
    <div className='w-full flex h-screen overflow-hidden'>
      <Sidebar user={activeUser?.user} />
      <main className='flex-1 overflow-hidden'>
        <Header />
        {children}
      </main>
    </div>
  )
}

export default layout
