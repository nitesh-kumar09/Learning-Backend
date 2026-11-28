
const mongoose = require('mongoose');

const connectToDb = ()=>{
    mongoose.connect(process.env.DB_URL).then(()=>{
        console.log('Database connected.')
    })
}

module.exports = connectToDb;

