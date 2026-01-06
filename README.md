## Nodejs performance 
- Add api rate limiting
- Cluster module for increasing the throughput
- Worker or message browker to cpu heavy task
- For notification use kakfa sns
- Upload file in chunk
- Clinic to understanf the meory usase or any issue in heaps
- compression for compress, browser by default decompress it back.d
- Caching - ead-through / write-through
- Database optimization like indexing, undrstand read heavy , sharding etc for db, Reuse DB connections
- Async & background procesisng using kafka, sns etc.
-  API Gateway / Reverse Proxy
- NGINX / Envoy
- HTTP -> HTTPS
Request buffering
- Logging
- versioniing of api



## Nodejs security checks 
- x-POWERRD-BY 
```
app.disable('x-powered-by');
```
- HELMET
- VIRUS SCAN WHEN UPLOAD FILES.(ClamAV)
- RATE LIMIT
- AUTHENTICATION AND AUTHORIZATIN
- ENV MANAGEMENT USING .ENV, OR AWS PARAMETER STORE
- INPUT VALIDATION AND PROPER CHECKS, EXPRESS-VALIDATOR
- CORS POLICY
- USE HTTPS
- ependency & Supply Chain Security (Commonly Missed), NPM AUDIT
- REMOVE UNUSE PACKAGE.
- Logging , error & ubf keajage, do not expose to production.
- Versioning 
-OWASP Top 10



## Nodejs heepstorage , api failure , retry machism



## Worker thread 

Worker Threads in Node.js are used to offload CPU-intensive tasks from the main event loop to separate threads, enabling true parallel execution without blocking incoming requests. They are ideal for compute-heavy workloads like image processing or crypto, and should be used with a worker pool in production.

Typical tasks:

- Image processing
- Video transcoding
- PDF generation
- Sending emails
- Webhooks
- Data aggregation

### Worker patterns in Nodejs

```

Express API
   │
   ├── HTTP Request
   ├── Offload CPU work
   ▼
Worker Thread
   │
   └── Send result back


```

## Flow 

- Client hits /heavy

- Main thread creates a worker
- Worker runs heavy CPU task
- Worker sends result via postMessage
- Main thread receives it and responds
- Event loop stays free 🟢