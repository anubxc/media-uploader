const app = require('./src/app')
const connnectDB = require("./src/db/db")
require("dotenv").config()


connnectDB()

app.listen(3000,()=>{
    console.log("server is running on port 3000");
})