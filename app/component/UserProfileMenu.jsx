"use client"
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"

export default function UserProfileMenu({ user }) {
    const router = useRouter();
    
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aschild = "true">
        <img
          src={user?.image}
          alt="user"
          className="w-7 h-7 rounded-full cursor-pointer object-cover"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{user?.name}</DropdownMenuLabel>

          <DropdownMenuItem>{user?.email}</DropdownMenuItem>

          <DropdownMenuItem
            onClick={async() => {
              await authClient.signOut();
              router.replace("/sign-in")
              
            }}
            className="text-red-500 cursor-pointer"
          >
            Logout
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}