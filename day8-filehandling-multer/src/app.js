const express=require("express");
const app = express();
const userRotes=require("./routes/user.routes")

app.use(express.json());

app.use("/user",userRotes);

app.get("/", (req, res) => {
    res.send("running succesfully");
});

module.exports=app;



