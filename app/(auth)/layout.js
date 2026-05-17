import React from 'react'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import {redirect} from "next/navigation"
async function Authlayout({children}) {
  const session = await auth.api.getSession({
      headers : await headers()
    })
    console.log("session",session);
    if(session){
      return redirect("/")
    }
   
  return (
    <>
   
    {children}
    </>
  )
}

export default Authlayout;