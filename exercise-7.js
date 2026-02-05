import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

const result = await collection.deleteOne({ customer_name: "Jack" });

console.log(result);
