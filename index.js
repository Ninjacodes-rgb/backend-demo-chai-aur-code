require('dotenv').config()
const express = require('express')

const app = express()

const port = 3000

app.get('/', (req, res) => { //req=request, res=response
  res.send('Hello World!') //for some request show response
})

app.get('/twitter', (req, res)=>{
    res.send('Hello Twitter!')
})

app.get('/login', (req, res)=>{
    res.send('<h1>please login at ninjacode</h1>')
})

app.get('/youtube', (req,res)=>{
    res.send('<h2>Welcome to youtube</h2>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
