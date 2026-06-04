const express = require("express")

const app = express()

const noteModel = require("./models/note.model")

app.use(express.json()) 

app.post("/api/notes", async (req , res)=>{
  const{title, description, age} = req.body;

  const note = await noteModel.create({
  title,
  description,
  age
})
res.status(201).json({
  message : "Note created successfully",
  note
})
})

app.get("/api/notes",async(req, res)=>{
  const notes = await noteModel.find()
  res.status(200).json({
    message : "Notes fetched successfully",
    notes
  })
})

app.delete("/api/notes/:id" , async(req , res)=>{
  const id = req.params.id

  const notes = await noteModel.findByIdAndDelete(id)

  res.status(200).json({
    message : "Note deleted successfully"
  })
})
 

app.patch("/api/notes/:id" , async(req , res)=>{
  const id = req.params.id

  const {description} = req.body

  const notes = await noteModel.findByIdAndUpdate(id, { description })

  res.status(200).json({
    message : "Note updated successfully"
  })


})

module.exports = app