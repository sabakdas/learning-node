import {createServer, IncomingMessage, Server, ServerResponse} from "http";
import { json } from "stream/consumers";
import { routeHandler } from "./routes/route";
import config from "./config";
const server:Server = createServer((req:IncomingMessage,res:ServerResponse)=>{
 
routeHandler(req,res);
},
);
server.listen(config.Port,()=>{
    console.log(`Server is running on the port ${config.Port}`)
});