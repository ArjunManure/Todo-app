const express   = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

//Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/todos",require("./routes/todos"))

app.get("/" ,(req,res) => res.send("Todo Api Calling"))

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})