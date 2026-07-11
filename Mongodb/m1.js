// 1.Require mongooes
const mg = require("mongoose")

// 2. Connect mongoDB
mg.connect("mongodb://localhost:27017/mydb")
    .then(()=>console.log("Connection Successfully"))
    .catch((e)=>console.log("Cannot Connect",e))

// 3. Create a schema
const sc = mg.Schema({
    sname:String,
    age:Number,
    pass:Boolean,
    doj:Date,
    division:Object,
    marks:Array
},{strict:false})

// 4. Create a model
mg.pluralize(null)
const student = new mg.model("student",sc)

// 5. Perform operations (CRUD)

// InsertOne
const created = async () => {
    try {
        var s1 = new student({sname:"Saumya",age:19,pass:true,doj:new Date('2025-04-15'),division:{dept:"SY1",class:"A1"},marks:[25,24,23],new:"mydata"})
        var r = await s1.save()
        console.log("Insert Success",r);
    } catch (e) {
        console.log("Insert Failed",e);
    }
}
// created()

const sm = [
    {
        sname:"Saumya1",
        age:20,
        pass:true,
        doj:new Date('2025-04-16'),
        division:{dept:"SY1",class:"A2"},
        marks:[24,23,22],
        new:"mydata1"
    },
    {
        sname:"Saumya2",
        age:21,
        pass:true,
        doj:new Date('2025-04-17'),
        division:{dept:"SY2",class:"A3"},
        marks:[23,22,21],
        new:"mydata2"
    },
    {
        sname:"Saumya3",
        age:22,
        pass:true,
        doj:new Date('2025-04-17'),
        division:{dept:"SY3",class:"A4"},
        marks:[22,21,20],
        new:"mydata3"
    }
]

// InsertMany
const createdM = async () => {
    try {
        var r = await student.insertMany(sm)
        console.log("Insert Success",r);
    } catch (e) {
        console.log("Insert Failed",e);
    }
}
// createdM()

const operations = async () => {
    try {
        var r = []
        r.push(await student.findOne({sname:"Saumya1"}))
        r.push(await student.find({age:{$gt:19}}))
        r.push(await student.updateOne({sname:"Saumya"},{$set : {sname:"SaumyaNew"}}))
        r.push(await student.updateMany({age:{$gt:18}},{$inc:{age:3}}))
        r.push(await student.findByIdAndUpdate("6a48ba51ca5fff98d92fd744",{$set:{sname:"Saumya3New"}}))
        id2 = await student.findOne({sname:"Saumya2"},{_id:1})
        console.log(`${id2._id}`)
        r.push(await student.findByIdAndUpdate(id2,{$set:{sname:"Saumya2New"}}))
        console.log("Result Successful",r);
        
    } catch (e) {
        console.log("Insert Failed",e);
    }
}
operations()