
const express = require('express');
const noteModel = require('./model/notes.model.js')
const app = express();

app.use(express.json())

app.post('/notes',async (req,res)=>{

    const {title, description} = req.body;

    const notes =  await  noteModel.create({
        title,description
    })

    res.json({
        notes,
        message:'Notes created successfully.'
    })
})




module.exports = app;