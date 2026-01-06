
import { Kafka } from "kafkajs";

const consumer = Kafka.consumer({
  groupId: 'analytics-service'
});

await consumer.connect();
await consumer.subscribe({
  topic: 'order.created',
  fromBeginning: false
});



await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log('📊 Tracking analytics for', order.id);
  }
});
