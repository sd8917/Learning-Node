import express from 'express';
import { Worker } from 'worker_threads';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// Fix for __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Fetched successful"
  });
});

app.get("/heavy", (req, res) => {
  const worker = new Worker(
    path.join(__dirname, 'worker.js'),
    { workerData: 20 }
  );

  worker.on('message', (result) => {
    res.json({
      success: true,
      result
    });
  });

  worker.on('error', (err) => {
    res.status(500).json({ error: err.message });
  });

  worker.on('exit', (code) => {
    if (code !== 0) {
      console.error(`Worker stopped with exit code ${code}`);
    }
  });
});

const PORT = 8080;
app.listen(PORT, () => {
  console.log("App is running on", PORT);
});
