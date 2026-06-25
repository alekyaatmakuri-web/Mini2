const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/jobportal")
.then(()=>{
    console.log("MongoDB Connected");
})
.catch(err=>{
    console.log(err);
});


app.use("/api/jobs", require("./routes/jobRoutes"));


app.get("/",(req,res)=>{
    res.send("Job Portal API Running");
});


const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
});