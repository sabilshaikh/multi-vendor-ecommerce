import app from "./src/app.js"
import connectToDB from "./src/config/database.js";


async function startServer(){
    try{
       await connectToDB()

        app.listen(3000, ()=>{
            console.log("server is running at port 3000");
            
        })
    }catch(error){
        console.log("Failed to start server " , error.message);
        process.exit(1)
        
    }
}

startServer()