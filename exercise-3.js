import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

const result1 = await collection.find({}).sort({ total_price: -1 }).toArray();
const result2 = await collection.find({}).sort({ created_at: 1 }).toArray();

console.log(result1);
console.log(result2);
