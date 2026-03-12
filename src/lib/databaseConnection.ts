import mongoose, {Mongoose} from "mongoose";

interface MongooseCache {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null
}



const MONGODB_URL = process.env.MONGODB_URI as string;

declare global {
    var mongoose:MongooseCache | undefined;
}

let cached:MongooseCache = global.mongoose || {conn:null, promise:null};

if(!global.mongoose){
    global.mongoose = cached
}

export const connectDB = async ():Promise<Mongoose> => {
    if(cached.conn) return cached.conn;

    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URL, {
            dbName: "ttb-associates",
            bufferCommands: false
        })
    }

    cached.conn = await cached.promise

    return cached.conn
}