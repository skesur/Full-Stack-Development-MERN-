const express = require('express');
const mg = require("mongoose");
const app = express();
const cors = require("cors");

app.use(cors())
app.use(express.json())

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


const rusers = mg.model("rusers",sc)

app.post("/signup", async (req,res)=>{
    console.log("jkghjkhk")
    try {
        console.log("hello")
        var un = req.body.un
        var pw = req.body.pw
        var r1 = new rusers({username:un,password:pw})
        var r = await r1.save()
        res.send(un+" Inserted Successfully")
    } catch (e) {
        console.log("Insert failed "+e.message);
        res.send("User cannot be saved!!!")
    }
})

app.get("/show", async (req,res)=>{
    try {
        var r1 = await rusers.find()
        console.log("Find successfully ",r1);
        res.send(r1)
    } catch (e) {
        console.log("Get failed "+e.message);
        res.send("User cannot be get!!!")
    }
})

app.post("/update", async (req,res)=>{
    try {
        var r1 = await rusers.updateOne({username:req.body.un},{username:req.body.nun})
        res.send(req.body.un+" Updated Successfully")
    } catch (e) {
        console.log("Update failed "+e.message);
        res.send("User cannot be updated!!!")
    }
})

app.post("/deleteuser", async (req,res)=>{
    try {
        var c = await rusers.countDocuments({username:req.body.un})
        if (c>0){
            var r1 = await rusers.deleteOne({username:req.body.un})
            res.send(req.body.un+" Deleted Successfully")
        }else {
            res.send("User not found")
        }
    } catch (e) {
        console.log("Delete failed "+e.message);
        res.send("User cannot be deleted!!!")
    }
})

app.listen(4000,console.log("Listening..."))