const cluster  = require('cluster');
const express = require('express')
const os = require('os');

const port = process.env.PORT ?? 3000;


const cpu_core = os.cpus().length;
// const cpu_core = os.availableParallelism();
// console.log(cpu_core)
// console.log(cluster.isPrimary);


if (cluster.isPrimary) {
    for (let i = 0; i < cpu_core; i++) {
    cluster.fork();
  }
} else {
const app = express()
app.get('/', (req, res) => {
  res.send(`<h2>Hello World! my pid is : ${process.pid} </h2>`)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

}