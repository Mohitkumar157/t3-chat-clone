import {z} from "zod";

export const messageZodSchema = z.object({
    userId : z.string(),
    role : z.enum(["user", "ai"]),
    content : z.string().min(1),
})