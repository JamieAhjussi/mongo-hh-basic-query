import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

const result = await collection
  .find({
    $and: [{ quantity: { $lt: 5 } }, { credit_card_type: "mastercard" }],
  })
  .toArray();

const result2 = await collection
  .find({
    $and: [
      { size: "small" },
      { quantity: { $gte: 1 } },
      { quantity: { $lt: 5 } },
    ],
  })
  .toArray();

const result3 = await collection
  .find({
    $and: [{ quantity: { $gte: 10 }, credit_card_type: null }],
  })
  .toArray();

// console.log(result);
console.log(result3);
