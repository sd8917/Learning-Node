import { Kafka } from "kafkajs";

const consumer = Kafka.consumer({
  groupId: 'inventory-service'
});

await consumer.connect();

await consumer.subscribe({
  topic: 'order.created',
  fromBeginning: false
});


await consumer.run({
  eachMessage: async ({ message }) => {
    const order = JSON.parse(message.value.toString());

    console.log('📦 Updating inventory for', order.id);
  }
});
