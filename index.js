const express = require ('express')
let app = express()

app.get("/", (req, res) =>{
    res.send('<h1>Hola mundo</h1> <p>desde express</p>')
})

app.listen(3000)