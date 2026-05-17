"use client";

import { useState } from "react";
import ChatWelcomeTabs from "./ChatWelcomeTabs";
import ChatMeassageForm from "./ChatMeassageForm";

function ChatMessageView({user}) {
    const [selectedMessage , setSelectedMessage] = useState("");
    const handelMessageChange = () =>{
      setSelectedMessage("");
    }
  return (
    <div className="h-screen flex flex-col justify-center items-center ">
      <ChatWelcomeTabs userName={user?.name}/>
      <ChatMeassageForm 
       initialMessage={selectedMessage}
       onMessageChange={handelMessageChange}
      />
    </div>
  )
}

export default ChatMessageView
