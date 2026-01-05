const express = require("express");
const app = express();
const fileuploaded  = require("express-fileupload")
require("dotenv").config();

const PORT = process.env.PORT || 4000;


// adding  middlwares 
app.use(express.json());
app.use(fileuploaded({
    useTempFiles: true,
    tempFileDir: "/tmp/",
}))

// mounting 
const router = require("./routes/files");
app.use("/api/v1/upload" , router);

const {dbconnet} = require("./config/database");
dbconnet();

const cloudinaryconnect = require("./config/cloudinary");
cloudinaryconnect();

app.listen(PORT, () => {
    console.log("server suru ho gya ji at " , PORT)
})

