import { parentPort } from "worker_threads";

// Heavy CPU function
function heavyCompute() {
  let sum = 0;

  for (let i = 0; i < 5_000_000; i++) {
    sum += i;
  }

  return sum;
}

parentPort.on("message", () => {
  const result = heavyCompute();

  parentPort.postMessage(result);
});