db.pizzaOrders.find({
    quantity: { $lt: 5 },
    credit_card_type: "mastercard"
})

db.pizzaOrders.find({size : "small", quantity : {$lt:5}})

db.pizzaOrders.find({quantity : {$gte:10}, credit_card_type : null})