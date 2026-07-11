// 1.Require mongooes
const mg = require("mongoose")
const v = require("validator")

// 2. Connect mongoDB
mg.connect("mongodb://localhost:27017/mydb")
    .then(()=>console.log("Connection Successfully"))
    .catch((e)=>console.log("Cannot Connect",e))

const sc = mg.Schema({
    cname : {
        type:String,
        required:true,
        uppercase:true
    },
    password : {
        type:String,
        minlength:[8,"Length must be greater than 8"],
        maxlength:[16,"Length must be lesser than 16"]
    },
    gender : {
        type:String,
        enum:["male","female","other"],
        trim:true
    },
    username : {
        type:String,
        match:/^[A-Za-z]+[0-9]+$/,
        unique:true
    },
    doj : {
        type:Date,
        required:true,
        default:new Date()
    },
    email : {
        type:String,
        validate:[v.isEmail,"Invalid Email"]
    },
    age : {
        type:Number,
        min:18,
        max:80
    },
    mobile : {
        type:String,
        validate:[(m)=>{
            var p = /^\+91[6-9][0-9]{9}$/;
            return p.test(m)
        },"Not indian mobile number"]
    }
})

// 4. Create a model
const customers = new mg.model("customers",sc)

// InsertOne
const created = async () => {
    try {
        var c1 = new customers({
            cname:"Saumya",
            password:"saumya@123",
            gender:"male",
            username:"A1",
            email:"saumya@gmail.com",
            mobile:"+919999999999",
            age:19
        })
        var c2 = new customers({
            password:"saumya",
            gender:"maleeeeeeeeeeeeeee",
            username:"A1 1a##",
            email:"saumya",
            mobile:"+9199999",
            age:14
        })
        var r = await c2.save()
        console.log("Insert Success",r);
    } catch (e) {
        console.log("Insert Failed",e.message);
    }
}
created()