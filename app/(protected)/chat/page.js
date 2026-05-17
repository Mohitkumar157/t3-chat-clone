import ChatMessageView from '@/app/chat/component/ChatMessageView'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import React from 'react'

async function page() {
  const {user} = await auth.api.getSession({
   headers : await headers()
  })
  console.log("Active user",user);
  
  return (
  
      <ChatMessageView user = {user}/>
    
  )
}

export default page
