const mongoose = require("mongoose");
const trasporter = require("../config/mail")

const fileschema = new mongoose.Schema({
    name : {
        type : String,
        required  : true,
    },
    email : {
        type : String,
        // required : true,
    },
    tags : {
        type : String,
        // required : true
    },
    fileurl : {
        type : String,
        // required : true

    }

})

fileschema.post("save" , async (doc) => {
     try {
      await  trasporter.sendMail({
        from : `Saurabhjangir`,
        to : doc.email,
        subject : "cloudinary",
        html : "<h1>Your file successfully upload on cloudinary</h1> <h2>aapka din shubh ho</h2>"
      })
     } catch (error) {
        
     }
})

module.exports = mongoose.model('File' , fileschema);