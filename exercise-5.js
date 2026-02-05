import { MongoClient } from "mongodb";
const client = new MongoClient("mongodb://127.0.0.1:27017");
await client.connect();

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

const result = await collection.insertOne({
  size: "small",
  total_price: 3000,
  quantity: 8,
  customer_name: "John",
  credit_card_type: null,
  created_at: "2021-02-07T10:48:40Z",
});

const result2 = await collection.insertMany([
  {
    size: "small",
    total_price: 3000,
    quantity: 1,
    customer_name: "James",
    credit_card_type: null,
    created_at: "2021-02-07T10:48:40Z",
  },
  {
    size: "large",
    total_price: 12000,
    quantity: 13,
    customer_name: "K",
    credit_card_type: null,
    created_at: "2022-03-05T10:48:40Z",
  },
  {
    size: "small",
    total_price: 2000,
    quantity: 2,
    customer_name: "Jack",
    credit_card_type: null,
    created_at: "2022-02-14T10:48:40Z",
  },
]);

console.log(result);
