"use server";

import {auth} from "@/lib/auth";
import { headers } from "next/headers";

export async function getLoggedInUser(){
    try {
        const activeUser = await auth.api.getSession({
            headers : await headers()
        })
        console.log("ATIVE USER",activeUser.user);
        return activeUser;
    } catch (error) {
        console.log(error);
    }
}