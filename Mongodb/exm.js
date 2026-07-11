const express = require('express');
const mg = require("mongoose");
const app = express()

mg.connect("mongodb://localhost:27017/mydb")
    .then(()=>console.log("Connection Successfully"))
    .catch((e)=>console.log("Cannot Connect",e))

const sc = mg.Schema({
    username : {
        type:String,
        match:/^[A-Za-z]+[0-9]+$/,
        unique:true
    },
    password : {
        type:String,
        minlength:[8,"Length must be greater than 8"],
        maxlength:[16,"Length must be lesser than 16"]
    }
})

const users = new mg.model("users",sc)

app.use(express.static(__dirname,{index:'login.html'}))

app.get("/login",async (req,res)=>{
    const username = req.query.username
    const password = req.query.password
    try {
        var c1 = new users({
            username:username,
            password:password
        })
        var r = await c1.save()
        console.log("Insert Success",r);
        res.send("Insertion Successful")
    } catch (e) {
        console.log("Insert Failed",e.message);
        res.send("Insertion Failed")
    }
})

app.listen(5000,()=>console.log("Server On"))