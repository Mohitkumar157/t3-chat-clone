import mongoose from "mongoose";
import { string } from "zod";
import { _enum } from "zod/v4/core";


const messageSchema = new mongoose.Schema({
    userId: {
        type: string,
        required: true
    },
    role: {
        type: string,
        enum: ["user", "ai"],
        required: true
    },
    content: {
        type: string,
        required: true,
    }
},
    { timestamps: true }
)


export default mongoose.models.Message || mongoose.model("Message" , messageSchema);