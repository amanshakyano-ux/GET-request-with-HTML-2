const express = require("express")
const router = express.Router();

const products = require("../controller/productsController.js")
router.get("/",products.getProduct)
module.exports = router;