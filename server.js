const app = require("./src/app");
const dns = require("dns");
dns.setServers(["8.8.8.8","8.8.4.4"]);
dns.setDefaultResultOrder('ipv4first');

const connectDB = require("./src/DB/db");

connectDB();

app.listen(3000,()=> {
    console.log("http://localhost:3000");
});