const express = require("express");
const {createOrder, updateOrder, deleteOrder, displayOrder} = require("../controllers/order-controller");
const router = express.Router();

router.post("/",createOrder);
router.patch("/:id",updateOrder);
router.delete("/:id",deleteOrder);
router.get("/",displayOrder);
module.exports = router;