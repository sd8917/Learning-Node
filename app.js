import express from 'express';
import { publishOrderCreated } from './producer.js';
const app = express();

app.get("/order", async (req, res) => {
    const order = {
        id: crypto.randomUUID(),
        userId: 39040,
        amount: 30
    };

     // Save order to DB (sync)
    // await Order.create(order);

    // Publish event (async)
    await publishOrderCreated(order)


    return res.json({
        sucess: true,
        message: `Order  created for orderId: ${order.id}`,
    })
})

app.get("/analytics", (req, res) => {


    return res.json({
        sucess: true,
        message: "Fetched successs",
        data: anytics
    })
})

app.get("/email", (req, res) => {

    return res.json({
        sucess: true,
        message: "Fetched successs",
        data: emails,
    })
})

const PORT = 8080;


app.listen(PORT, () => {
    console.log("App is runnin on port ", PORT, " Process id ", process.pid);
})

