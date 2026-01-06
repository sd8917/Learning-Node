## Kafka 
- Async processing
- High throughput
- Decoupling service
- Gauranteed delivery
- Retry and replay

Golden 
= API should publish events , not do heavy work.



## Real worlks
📌 Order Placed → Email + Analytics + Inventory


```
Client → Order API
        ↓
     Kafka Topic: order.created
        ↓
  ┌───────────────┬─────────────────┬─────────────────┐
  │ Email Service │ Analytics Service│ Inventory Service│
  └───────────────┴─────────────────┴─────────────────┘

```


Each consumer:

- Independent
- Scalable
- Retryable
- Fault-tolerant


## Installation

```
npm install kafkajs

```


