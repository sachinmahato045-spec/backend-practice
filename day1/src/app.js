
const express=require("express")
const app=express()

app.use(express.json())
let notes=[]
app.post('/notes',(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.json({
        message:"notes created successfully"
    })
})
app.get('/notes',(req,res)=>{
    res.json(notes)
})
app.patch('/notes/:index',(req,res)=>{
const index=req.params.index
const{title}=req.body
notes[index].title=title
  res.json({
        message:"notes updated successfully"
    })
})
app.delete('/notes/:index',(req,res)=>{
const index=req.params.index
delete notes[index]
  res.json({
        message:"notes deleted successfully"
    })
})
app.get("/", (req, res) => {
    res.send("Backend server is running successfully!");
});
module.exports=app