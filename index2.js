const express = require ('express')
let app = express()

app.get("/:num", (req, res) =>{
    let num = request.params.num;
    let random = parseInt(Math.random()*num)

    res.send(random)
})

app.listen(3001)