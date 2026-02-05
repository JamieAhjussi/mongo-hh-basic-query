import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

const result = await collection.updateMany(
  {
    customer_name: "Jack",
  },
  {
    $set: {
      isAdmin: false,
    },
  },
);

const result2 = await collection.updateMany(
  {},
  {
    $set: {
      country: "Thailand",
    },
  },
);

const result3 = await collection.updateOne(
  {
    customer_name: "M",
  },
  {
    $set: {
      size: "large",
      total_price: 200000,
      quantity: 20,
      customer_name: "M",
      credit_card_type: "mastercard",
      created_at: "2022-01-01T10:48:40Z",
    },
  },
  {
    upsert: true,
  },
);

console.log(result);
console.log(result2);
console.log(result3);
