const nodemailer = require("nodemailer");
require("dotenv").config();

const trasporter = nodemailer.createTransport({
    service : "gmail",
    auth : {
        user : process.env.MAIL_USER,
        pass : process.env.MAIL_PASS,
    }

})

module.exports = trasporter;