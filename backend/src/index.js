const express = require('express');
const cors = require("cors");
const http = require("http");
const {initSocket} = require("./sockets/socket");
const {ServerConfig} = require('./config');
const routes = require('./routes');
const app = express();
app.use(cors());
const server = http.createServer(app);
initSocket(server);
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api',routes);

app.listen(ServerConfig.PORT, ()=>{
    console.log("Server is Up",ServerConfig.PORT);
});