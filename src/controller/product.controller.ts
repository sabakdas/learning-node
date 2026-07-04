import type { IncomingMessage, ServerResponse } from "node:http";
import { insertProduct, readProduct } from "../service/product.service";
import type { IProduct } from "../types/product.type";
import { connected, send } from "node:process";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendResponse";

export const productController = async(req:IncomingMessage,res:ServerResponse)=>{
    // console.log("Request",req);
    const url=req.url;
    const method=req.method;
    const urlParts = url?.split("/");
    // console.log(urlParts);
    const id = urlParts && urlParts[1]=== 'products'? Number(urlParts[2]):null;
    // console.log("This is the acutal id:",id);

    //get all products
     if(url === "/products" && method==="GET"){
        try{
             const products=readProduct();
       
      return sendResponse(res,200,true, "products retived successfully",products);
        }
        catch(error){
          return  sendResponse(res,500,false, "something went wrong!!",error);
        }
        // const products =[
        //     {
        //         id:1,
        //         name:"product-1"
        //     },
        // ];
       
       
     }
     else if(method === "GET" && id !==null){
        //get single products
        try {
            const products = readProduct();
        const product = products.find((p:IProduct)=>p.id === id);
        if(!product){
            return sendResponse(res,404,false,"product not found!");
            
        }
        // console.log(product);
         return sendResponse(res,200,true, "products retived successfully",product);
            
        } catch (error) {
            return  sendResponse(res,500,false, "something went wrong!!",error);
        }
     }
     else if (method === "POST" && url === '/products'){

        //Created Product by Post Method
        const body = await parseBody(req);

        // console.log("Body",body);
        const products = readProduct();
        const newProduct = {
            id:Date.now(),
            ...body,
        };
        // console.log(newProduct);
        products.push(newProduct);
        // console.log(products);
        insertProduct(products);
        res.writeHead(200,{"content-type":"application/json"});

        res.end(JSON.stringify({message:"products created successfully",
            data:products,
        }));
     }
     else if(method === "PUT" && id != null){
        const body = await parseBody(req);
        const products = readProduct();
        const index =products.findIndex((p:IProduct) =>p.id === id);
        // console.log(index);
        if(index < 0){
           res.writeHead(404,{"content-type":"application/json"});

        res.end(JSON.stringify({message:"product not found!",
            data:null,
        }),
    );
        }

        // console.log(products[index]);
        products[index]={id:products[index].id,...body};
        insertProduct(products);
         res.writeHead(200,{"content-type":"application/json"});

        res.end(JSON.stringify({message:"products updated successfully",
            data:products[index],
        }));
     }
     //delete method
     else if ( method === "DELETE" && id !== null ){
        const products = readProduct();
        const index = products.findIndex((p:IProduct) => p.id === id);
         if(index < 0){
          
           res.writeHead(404,{"content-type":"application/json"});

        res.end(JSON.stringify({message:"product not found!",
            data:null,
        }),
    );
     }
    //  const arr = ["1","3","4","5"];
    //  arr.splice(2,1);
    //  console.log(arr);
    products.splice(index,1);
    // console.log(products);
    insertProduct(products)
     res.writeHead(200,{"content-type":"application/json"});

        res.end(JSON.stringify({message:"product deleted successfully!",
            data:null,
        }),
    );
    }
};