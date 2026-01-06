## Cluster

Why use Cluster with Express?

Express runs on one event loop

One event loop = one CPU core

Cluster allows multiple Express servers (workers)

Each worker:

has its own event loop

has its own memory

runs on different CPU cores

```

                ┌────────────┐
                │  MASTER    │
                │  Process   │
                └─────┬──────┘
                      │ fork()
        ┌─────────────┼─────────────┐
        │             │             │
   ┌────▼────┐   ┌────▼────┐   ┌────▼────┐
   │ Worker1 │   │ Worker2 │   │ Worker3 │
   └────┬────┘   └────┬────┘   └────┬────┘
        │             │             │
        └────── HTTP Server (Same Port)


```

5️⃣ How Load Balancing Works

- Default (Round-Robin – Linux & macOS)

Request1 → Worker1
Request2 → Worker2
Request3 → Worker3
Request4 → Worker1

## Zooming in nodejs working

```

┌──────────────────────────────┐
│        Node.js Process       │
│                              │
│  ┌───────────┐               │
│  │ Call Stack│               │
│  └───────────┘               │
│         │                    │
│  ┌───────────┐               │
│  │ Event Loop│  (libuv)      │
│  └───────────┘               │
│         │                    │
│  ┌───────────┐               │
│  │ JS Heap   │               │
│  └───────────┘               │
│                              │
└──────────────────────────────┘

```