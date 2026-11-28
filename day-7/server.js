
require('dotenv').config();

const connectToDb = require('./src/config/database.js')

const app = require('./src/app.js');

const startServer = ()=>{
    try{
        connectToDb();
        const PORT = process.env.PORT || 5000;

        app.listen(PORT,()=>{
            console.log(`Server is running on port: ${PORT}`)
        })
    }catch(error){
        console.log("Database connection failed: ",error.message)
    }
}

startServer();