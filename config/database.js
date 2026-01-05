const mongoose = require("mongoose");
require("dotenv").config()

exports.dbconnet = () => {
 mongoose.connect(process.env.MONGO)
 .then(() => {
    console.log("db connection success")
 })
 .catch((err) => {
    console.log(err)
    process.exit(1);
 })
}
