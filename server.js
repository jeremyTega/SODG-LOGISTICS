const express = require ("express")
const app = express();
app.use(express.json())
const PORT = 4682
const cors = require('cors')
const db = require('./config/db')
const packageRouter = require('./routers/packageRoutes')

app.use(packageRouter)
app.use(cors({origin:"*"}));


app.listen(PORT, ()=>{
    console.log(`app is listening to ${PORT}`)
})
