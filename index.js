import express from "express";
import { Worker } from "worker_threads";
import os from "os";
import cluster from "cluster";
import heapdump from "heapdump";
import compression from "compression";

const PORT = 8080;

const app = express();

app.use(compression());

// Middleware to parse JSON
// app.use(express.json());

const numCPUs = os.cpus().length;

console.log("Number of CPU cores:", os.cpus().length);
console.log("PID:", process.pid);
console.log("numCPUs:", numCPUs);


//======== With clusters it handles 1443+ requests in 10 seconds through multiple cores ============

// if (cluster.isPrimary) {
//   console.log(`Master ${process.pid} is running`);

//   for (let i = 0; i < numCPUs; i++) cluster.fork();

//   cluster.on("exit", (worker, code, signal) => {
//     console.log(`Worker ${worker.process.pid} died, restarting...`);
//     cluster.fork();
//   });
// } else {
//   const app = express();
// app.use(express.json());   // Middleware can increases latency which is bad.

//   app.get("/", (req, res) => {
//     res.send(`Hello from worker ${process.pid}`);
//   });

//   const server = app.listen(PORT, () => {
//     console.log(`Worker ${process.pid} started on port ${PORT}`);
//   });

//   process.on("SIGTERM", () => {
//     console.log(`Worker ${process.pid} shutting down...`);
//     server.close(() => process.exit(0));
//   });
// }


//============ Example- Without clusters it handles 746 requests in 10 seconds through single core ============

//   app.get("/", (req, res) => {
//     res.send(`Hello from worker ${process.pid}`);
//   });

//   const server = app.listen(PORT, () => {
//     console.log(`Worker ${process.pid} started on port ${PORT}`);
//   });


//============ Topic- Example- With Worker Threads to handle blocking tasks ============
app.get("/non-blocking", (req, res) => {
  
  res.send(`Non-Blocking `);
});

app.get("/blocking", (req, res) => {

 const worker = new Worker("./heavy-tasks/worker.js");
    console.log("4444")

  worker.postMessage("start"); // This line is always required to start the worker

  worker.on("message", (result) => {
    console.log("333")
    res.send(`Worker finished heavy task! Sum = ${result}`);
     worker.terminate();
  });

  worker.on("error", (err) => {
    console.error(err);
    res.status(500).send("Worker error");
  });
});

app.get("/blocking-two", (req, res) => {

 const worker = new Worker("./heavy-tasks/workerTwo.js");
    console.log("4444")

  worker.postMessage("two"); // This line is always required to start the worker

  worker.on("message", (result) => {
    console.log("333")

    res.send(`Worker finished heavy task! Sum = ${result}`);
    worker.terminate();
  });

  worker.on("error", (err) => {
    console.error(err);
    res.status(500).send("Worker error");
  });
});

app.get("/blocking-three", (req, res) => {

 const worker = new Worker("./heavy-tasks/workerTwo.js");
    console.log("4444")

  worker.postMessage("three"); // This line is always required to start the worker

  worker.on("message", (result) => {
    console.log("333")

    res.send(`Worker finished heavy task! Sum = ${result}`);
    worker.terminate();
  });

  worker.on("error", (err) => {
    console.error(err);
    res.status(500).send("Worker error");
  });
});


app.get("/compress", (req, res) => {
  const payload= "Hello Ronak";
   res.json(payload.repeat(1000));
})

// setInterval(() => {
// console.log("Checkkkk",process.memoryUsage());

// }, 5000)


// setInterval(() => {
//   heapdump.writeSnapshot('./' + Date.now() + '.heapsnapshot');
//   console.log('Snapshot saved');
// }, 60000);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});