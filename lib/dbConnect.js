import mongoose from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI

let isConnected = false;
export async function dbConnect() {
    if (isConnected) {
        console.log("Already connected to database");
        return;
    }
    try {
        const db = await mongoose.connect(MONGODB_URI);
        isConnected = db.connection.readyState === 1;
    } catch (error) {
        console.log("Something wr=ent wrong", error);
    }

}