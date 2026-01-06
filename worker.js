import { parentPort, workerData } from 'worker_threads';

// simulate heavy computation
function heavyTask(n) {
  let sum = 0;
  for (let i = 0; i < n * 1e7; i++) {
    sum += i;
  }
  return sum;
}

const result = heavyTask(workerData);

console.log('result ', result);

// send result back
parentPort.postMessage(result);
