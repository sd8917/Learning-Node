import { kafka } from './kafka.config.js';

const consumer = kafka.consumer({
  groupId: 'email-service'
});

await consumer.connect();
await consumer.subscribe({
  topic: 'order.created',
  fromBeginning: false
});

await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log('📧 Sending email for order', order.id);

    // simulate email send
    // await sendEmail(order.userId);
    console.log("== Email sent for the order ", order.userId)
  }
});
