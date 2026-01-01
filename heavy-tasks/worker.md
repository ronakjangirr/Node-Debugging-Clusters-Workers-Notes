1️⃣ What worker.terminate() does

When you create a Worker in Node.js:

const { Worker } = require('worker_threads');
const worker = new Worker('./heavyWorker.js');

The worker runs in its own thread.
After it finishes its task, the thread still exists in memory until Node cleans it up.
worker.terminate() immediately stops the worker thread and frees its resources.