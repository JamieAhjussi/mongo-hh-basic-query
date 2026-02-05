import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

const resultName = await collection.findOne({ customer_name: "Cherlyn" });
const resultCreditCard = await collection.find({
  credit_card_type: "mastercard",
});
const resultSize = await collection.find({ size: "medium" });

console.log(resultName);
console.log(resultCreditCard);
console.log(resultSize);
