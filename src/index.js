import express from 'express'
import connectDB from './config/dbConfig.js'

import apiRouter from './routing/apiRouter.js'
import globalErrorHandler from './utils/globalErrorHandler.js'
import ip from 'ip'
import rateLimit from 'express-rate-limit'
import cors from 'cors'
const app = express() // this app is a server object instance
const PORT = 3000

const allowedOrigins = [
  "http://localhost:5173",     // React dev (Vite)
]

app.use(cors({
  origin: function (origin, callback) {
    // allow tools like Postman (no origin)
    if (!origin) return callback(null, true)

    if (allowedOrigins.includes(origin)) {
      return callback(null, true)
    }

    return callback(new Error("Not allowed by CORS"))
  },

  credentials: true
}))

const limiter = rateLimit({
	windowMs: 1 * 60 * 1000, // 1minutes
	limit: 5, // 5requuest per minute (just for checking..)
    message:"Too many requests! please try again later."
})

// Apply the rate limiting middleware to all requests.
// app.use(limiter)


// “For every incoming request, execute this function before reaching route handlers.”
app.use(express.json())// we use app.use() to add any middleware to every single request. 

app.use(express.urlencoded({extended:true})) //extended: true → Can parse nested objects (deep objects, arrays)


app.use('/api',apiRouter)

app.get('/ping',(req,res)=>{

    const ipaddr = ip.address()
    res.json({
        message:"Pong" + ipaddr
    })
})

app.use(globalErrorHandler)

app.listen(PORT,()=>{
    console.log(`server is listening on port ${PORT}`)
    connectDB()
})


// client -----> lb --->server 2
//                  --->server 2