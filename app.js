import express from 'express';
import cluster from 'cluster'
import os from 'os';
const app = express();

// console.log("cluster ", cluster.isPrimary);
// console.log("os ", os.cpus().length)

app.get("/", (req, res) => {
    return res.json({
        sucess: true,
        message: "Fetched successs",
        data: `Response from ${process.pid}`
    })
})

const PORT = 8080;

// if (cluster.isPrimary) {
//     for (let i = 0; i <  os.cpus().length; i++){
//         cluster.fork();
//     }
// }
// else {
    app.listen(PORT, () => {
        console.log("App is runnin on port ", PORT, " Process id ", process.pid);
    })
// }
