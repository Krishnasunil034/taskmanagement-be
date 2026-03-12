const express = require('express')
const cors = require('cors')

require('dotenv').config()
require('./dbConfig')
const router = require('./routes')



const server = new express()

server.use(cors())

server.use(express.json())

server.use(router)

const PORT = 3000||process.env.PORT

server.listen(PORT,()=>{
    console.log("connected to mongoDb")
})


