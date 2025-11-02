import  express from 'express'
import  cors from 'cors'
import  cookieParser from 'cookie-parser'
import 'dotenv/config'
import connectDB from './config/connectDB.js'
import userRouter from './routes/userRoutes.js'
import productRouter from './routes/productRoutes.js'
import cartRouter from './routes/cartRoutes.js'
import orderRouter from './routes/orderRoutes.js'

const app = express()

const port =process.env.PORT || 3000


// middlewares

 const corsOptions = {
      origin: process.env.FRONTEND_URL, 
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
    }


app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser())

//database connection

connectDB()

//routes

app.use('/api/users',userRouter)
app.use('/api/products',productRouter)
app.use('/api/carts',cartRouter)
app.use('/api/orders',orderRouter)



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
