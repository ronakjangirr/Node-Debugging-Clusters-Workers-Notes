import { parentPort } from "worker_threads";

// Heavy CPU function
function heavyComputeTwo() {
    console.log("111")
  let sum = 0;

  for (let i = 0; i < 5_000_000; i++) {
    sum += i;
  }

  return sum;
}

function heavyComputeThree() {
    console.log("111")
  let sum = 0;

  for (let i = 0; i < 5_000_000; i++) {
    sum += i;
  }

  return sum;
}

// Receive which task to run
parentPort.on("message", (task) => {
  let result;
  if (task === "two") {
    result = heavyComputeTwo();
  } else if (task === "three") {
    result = heavyComputeThree();
  }

  parentPort.postMessage(result); // Send **only one message**
});