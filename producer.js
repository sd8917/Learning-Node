import {kafka} from './kafka.config.js';

const producer = kafka.producer();

export async function publishOrderCreated(order) {
  await producer.connect();

  await producer.send({
    topic: 'order.created',
    messages: [
      {
        key: order.id,
        value: JSON.stringify(order)
      }
    ]
  });

  await producer.disconnect();
}
