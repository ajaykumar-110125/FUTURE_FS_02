const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const bodyParser = require("body-parser")

const Lead = require("./models/Lead")

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use(express.static("public"))

mongoose.connect("mongodb://127.0.0.1:27017/minicrm")

// CREATE LEAD
app.post("/api/leads", async (req,res)=>{

const lead = new Lead(req.body)
await lead.save()

res.json(lead)

})

// GET ALL LEADS
app.get("/api/leads", async(req,res)=>{

const leads = await Lead.find()
res.json(leads)

})

// UPDATE STATUS
app.put("/api/leads/:id", async(req,res)=>{

const lead = await Lead.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
)

res.json(lead)

})

// DELETE LEAD
app.delete("/api/leads/:id", async(req,res)=>{

await Lead.findByIdAndDelete(req.params.id)

res.json({message:"Deleted"})

})

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000")
})