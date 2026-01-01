Topic - Cluster
Cluster- It is used for many purposes like load balancing, handling cpu heavy tasks but main purpose is to creating 
Processess(Same node js app or like copy) which can handle the many requests. 
We can create many process but it we have to check our cpu cores like if we have 8 cores then, 8 proceess can created which can handle many requests on single seconds. like in below Our server is handling ~1,550 requests per second on average. and not overall 10 seconds.

Install autocannon lib to check how much requests can our node cores can handle in particular time.

How to check load test, Open 2 terminals
1st Terminal start node app-
npm run dev 

Then 

2nd Terminal-
autocannon -c 30 -d 10 http://localhost:8080/

-c is connections
-d 10 is a duration (time) in seconds.
and we can change above data

For clusters it is use to run the multiple node app(process) on our different cores, so
that many requests can handle in per seconds.
Below is the output of handle the request after clusters average - 1549 in per 1 second through single node process.

┌─────────┬──────┬───────┬───────┬───────┬──────────┬──────────┬────────┐
│ Stat    │ 2.5% │ 50%   │ 97.5% │ 99%   │ Avg      │ Stdev    │ Max    │
├─────────┼──────┼───────┼───────┼───────┼──────────┼──────────┼────────┤
│ Latency │ 3 ms │ 11 ms │ 49 ms │ 60 ms │ 18.81 ms │ 18.13 ms │ 197 ms │
└─────────┴──────┴───────┴───────┴───────┴──────────┴──────────┴────────┘
┌───────────┬────────┬────────┬────────┬────────┬─────────┬─────────┬────────┐
│ Stat      │ 1%     │ 2.5%   │ 50%    │ 97.5%  │ Avg     │ Stdev   │ Min    │
├───────────┼────────┼────────┼────────┼────────┼─────────┼─────────┼────────┤
│ Req/Sec   │ 1,410  │ 1,410  │ 1,561  │ 1,659  │ 1,549.7 │ 69.3    │ 1,410  │
├───────────┼────────┼────────┼────────┼────────┼─────────┼─────────┼────────┤
│ Bytes/Sec │ 378 kB │ 378 kB │ 419 kB │ 445 kB │ 415 kB  │ 18.5 kB │ 378 kB │
└───────────┴────────┴────────┴────────┴────────┴─────────┴─────────┴────────┘


Without cluster- 771 in 1 second.

┌─────────┬───────┬───────┬───────┬───────┬──────────┬─────────┬───────┐
│ Stat    │ 2.5%  │ 50%   │ 97.5% │ 99%   │ Avg      │ Stdev   │ Max   │
├─────────┼───────┼───────┼───────┼───────┼──────────┼─────────┼───────┤
│ Latency │ 35 ms │ 37 ms │ 52 ms │ 55 ms │ 38.33 ms │ 4.65 ms │ 78 ms │
└─────────┴───────┴───────┴───────┴───────┴──────────┴─────────┴───────┘
┌───────────┬────────┬────────┬────────┬────────┬────────┬─────────┬────────┐
│ Stat      │ 1%     │ 2.5%   │ 50%    │ 97.5%  │ Avg    │ Stdev   │ Min    │
├───────────┼────────┼────────┼────────┼────────┼────────┼─────────┼────────┤
│ Req/Sec   │ 701    │ 701    │ 775    │ 798    │ 771.8  │ 28.68   │ 701    │
├───────────┼────────┼────────┼────────┼────────┼────────┼─────────┼────────┤
│ Bytes/Sec │ 188 kB │ 188 kB │ 208 kB │ 214 kB │ 207 kB │ 7.68 kB │ 188 kB │
└───────────┴────────┴────────┴────────┴────────┴────────┴─────────┴────────┘


Q. This is how we use clusters in real life app?
What real-life apps usually do differently

a) Use a load balancer (optional but recommended)
In production, you don’t always bind each worker to the same port. Often you use:
NGINX or HAProxy → balances traffic to workers on different ports
Or cluster module alone → Node master automatically balances incoming connections

b) Logging & monitoring
Each worker logs its PID and important events.
You can use PM2, forever, or Docker/Kubernetes to automatically restart dead workers.

c) Graceful shutdown
Real apps handle SIGTERM, SIGINT to close connections before exiting.
Example:

process.on("SIGTERM", () => {
  console.log(`Worker ${process.pid} shutting down`);
  server.close(() => process.exit(0));
});

d) Avoid heavy synchronous loops
Your for loop simulates CPU load, but in real apps:
Heavy tasks are offloaded to Worker Threads or microservices
Otherwise one blocked worker affects all requests served by that process


