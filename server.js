const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

/* MongoDB Connection */
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));


/* Patient Schema */
const patientSchema = new mongoose.Schema({

fullName:{
type:String,
required:true
},

email:{
type:String,
required:true,
unique:true
},

phone:{
type:String,
required:true
},

age:Number,
gender:String,

disease:{
type:String,
required:true
},

doctorAssigned:{
type:String,
required:true
},

admissionDate:{
type:Date,
default:Date.now
},

roomNumber:Number,
patientType:String,

status:{
type:String,
default:"Admitted"
}

});

const Patient = mongoose.model("Patient",patientSchema);


/* CREATE PATIENT */
app.post("/patients", async(req,res)=>{
try{
const patient = new Patient(req.body);
await patient.save();
res.status(201).json(patient);
}
catch(err){
res.status(400).json({error:err.message});
}
});


/* GET ALL PATIENTS */
app.get("/patients", async(req,res)=>{
const patients = await Patient.find();
res.json(patients);
});


/* GET PATIENT BY ID */
app.get("/patients/:id", async(req,res)=>{
const patient = await Patient.findById(req.params.id);

if(!patient){
return res.status(404).json({message:"Patient not found"});
}

res.json(patient);
});


/* UPDATE PATIENT */
app.put("/patients/:id", async(req,res)=>{
const patient = await Patient.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(patient);
});


/* DELETE PATIENT */
app.delete("/patients/:id", async(req,res)=>{
await Patient.findByIdAndDelete(req.params.id);
res.json({message:"Patient deleted"});
});


/* SEARCH PATIENT */
app.get("/search", async(req,res)=>{
const name = req.query.name;

const patients = await Patient.find({
fullName:{$regex:name,$options:"i"}
});

res.json(patients);
});


app.listen(5000,()=>{
console.log("Server running on port 5000");
});
