// MongoDB

// - No- SQL Documnet based database
// - Strong supoort for aggregation Pipes
// - Works on BSON foramt
// - Best for node application

// Archiecture
//   - Mongo Collection 
//   - Schema
//   - Document

// Schema - Define the structure of the document
    // Schema used model
    // using the model we do CRUD oprations


const express = require('express') 
const mongoose = require('mongoose')


const app = express()
const PORT = 8000

//Connection
mongoose.connect("mongodb://127.0.0.1:27017/nodejs-mongo")
.then(() => {
    console.log("MongoDB connected");
})
.catch((err) => {
    console.log(err);
})

//Schema
const userSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
       
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    jobTitle:{
        type : String
    },
    gender:{
        type : String
    }
}, {timestamps : true})

//Model
const User = mongoose.model('user',userSchema)

//Middleware
app.use(express.urlencoded({ extended: false }));

//Routes
app.get('/api/users', async (req, res) => {
    const allDbUsers = await User.find({});

    return res.status(200).json(allDbUsers)
})

app.post('/api/users', async (req, res) => {
    const body = req.body;
    if(!body || !body.firstName|| !body.lastName || !body.email || !body.jobTitle || !body.gender){
        return res.status(400).json({
            message : "All fields are required"
        })
    }

    const result = await User.create({
        firstName : body.firstName,
        lastName : body.lastName,
        email : body.email,
        jobTitle : body.jobTitle,
        gender : body.gender
    })
    
    console.log(result);

    return res.status(201).json({msg:"success"})
})

app.delete('/api/users/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({msg:"success"})
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})