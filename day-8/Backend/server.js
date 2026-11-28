require('dotenv').config();
const app = require('./src/app.js');

const connectToDb = require('./src/config/database.js')


const startServer = ()=>{
    try{
        connectToDb();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, ()=>{
            console.log(`Server is running on PORT: ${PORT}`)
        })
    }catch(error){
        console.log('Database connection failed: ',error.message)
    }
}

startServer();



