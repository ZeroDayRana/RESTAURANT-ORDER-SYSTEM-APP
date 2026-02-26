const express = require("express");
const cors = require("cors");
const ordersRoute = require("./routes/orders-route");
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use("/",ordersRoute);
app.listen(port, ()=>{
    console.log("listening at port");
});