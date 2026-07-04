import type { IncomingMessage, ServerResponse } from "node:http";
import { productController } from "../controller/product.controller";

export const routeHandler = (req:IncomingMessage,res:ServerResponse)=>{
      //console.log(req.url); 
    //console.log(req.method);// "GET","POST","DELETE";
    const url = req.url
    const method =req.method

    if(url === '/' && method === "GET"){
        //console.log("this is root route");

        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify({message:"this is root route"}));
    }
    else if(url?.startsWith("/products") ){
       productController(req,res);
    }
    else{
        res.writeHead(404,{"content-type":"text/plain"})
        res.end("route not found");
    }
};