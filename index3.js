const express = require ('express')
let app = express()

let personNames = ["Ana", "Carlos", "Luca", "Karla", "Cris", "Hugo"]

app.get("/persona", (req, res) =>{
    res.send(personNames)
})

app.get("/persona/:parametro", (req, res) =>{
    let index = req.params.parametro
    
    if (personNames[index])

    res.send(personNames)
})

app.listen(3000)