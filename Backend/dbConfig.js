import { MongoClient } from "mongodb"
import dotenv from "dotenv"
dotenv.config();

const dbname = process.env.DB_NAME
const url = `mongodb+srv://jaydb:${process.env.DB_PASS}@cluster0.6kljimt.mongodb.net/?appName=Cluster0`

const client = new MongoClient(url);

export const collectionname = "list";

export const connection =async ()=>{
    const connect =await client.connect();
    return await connect.db(dbname);
} 