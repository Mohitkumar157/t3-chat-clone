"use client";

import { Button } from "@/components/ui/button";
import { Code, GraduationCap, Newspaper, Sparkles } from "lucide-react";
import { useState } from "react";

const CHAT_TAB_MESSAGE = [
  {
    tabName: "Create",
    icon: <Sparkles className="h-4 w-4" />,
    messages: [
      "Write a short story about a robot discovering emotions",
      "Help me outline a sci-fi novel set in a post-apocalyptic world",
      "Create a character profile for a complex villain with sympathetic motives",
      "Give me 5 creative writing prompts for flash fiction",
    ],
  },
  {
    tabName: "Explore",
    icon: <Newspaper className="h-4 w-4" />,
    messages: [
      "Good books for fans of Rick Rubin",
      "Countries ranked by number of corgis",
      "Most successful companies in the world",
      "How much does Claude cost?",
    ],
  },
  {
    tabName: "Code",
    icon: <Code className="h-4 w-4" />,
    messages: [
      "Write code to invert a binary search tree in Python",
      "What is the difference between Promise.all and Promise.allSettled?",
      "Explain React's useEffect cleanup function",
      "Best practices for error handling in async/await",
    ],
  },
  {
    tabName: "Learn",
    icon: <GraduationCap className="h-4 w-4" />,
    messages: [
      "Beginner's guide to TypeScript",
      "Explain the CAP theorem in distributed systems",
      "Why is AI so expensive?",
      "Are black holes real?",
    ],
  },
];



function ChatWelcomeTabs({userName}) {
  const [activeTab , setActiveTab] = useState(0)
  return (
   <div className="w-full h-auto flex flex-col justify-center items-center">
     <div className='max-w-fit text-start'>
      <h1 className="text-[24px]">How can I help you {userName.slice(0 , userName.indexOf(" ")) || userName}?</h1>
      <div className="tabs flex gap-2 flex-wrap w-full justify-center my-4!">
        {CHAT_TAB_MESSAGE.map((tab , index) => (
          <Button 
          variant={index === activeTab ? "default" : "secondary"}
          key={tab.tabName}
          className={"w-27 rounded-sm"}
          onClick = {() => setActiveTab(index)}
          >

            {tab.icon}
            <span className="ml-1!">{tab.tabName}</span>
          </Button>
        ))}
      </div>
      <div className="questions space-y-3 min-h-60 w-full flex flex-col">
        {CHAT_TAB_MESSAGE[activeTab].messages.map((q , i) =>(
          <button 
          key={i}
          className="w-full border-b border-accent-foreground cursor-pointer text-start text-sm text-muted-foreground hover:text-primary transition-colors duration-300 ease-in-out py-2!"
          >
             {q}
          </button>
        ))}
      </div>
    </div>
   </div>
  )
}

export default ChatWelcomeTabs
