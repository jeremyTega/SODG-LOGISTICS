const express = require ("express")
const app = express();
app.use(express.json())
const PORT = 4682
const cors = require('cors')
const db = require('./config/db')
const packageRouter = require('./routers/packageRoutes')

const allowedOrigins = [
  "https://www.sodg-logistics.com",
  "https://sodg-logistics-frontend.vercel.app",
  "http://localhost:3000"
];



app.use(express.json());

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    }
  })
);
app.use(packageRouter)
// app.use(cors({origin:"*"}));



app.listen(PORT, ()=>{
    console.log(`app is listening to ${PORT}`)
})



