const File = require("../models/file");
require("dotenv").config();
const cloudinary = require("cloudinary").v2;
const path = require("path");


// localfileupload in server folder , not in cloud 
const localfileupload = async (req,res) => {
      try {
           const {file}  = req.files;
           console.log( "ye hai file " ,file);
           let filepath = __dirname + "/files/" + Date.now() + path.extname(file.name);

           file.mv(filepath,(err) => {
              console.log(err);
           })
           
    res.status(200).json({
        success  : true,
        message : "file uploaded successfully on local-server",
        path : filepath,
    })


      } catch (error) {
        res.status(500).json({
            success : false ,
            message : error.message
        }) 
      }
}




async function fileuploadtocloud(file , folder , quality){
      const option = {
        folder : folder,
        resource_type: "auto",
      } 
  
  if(quality){
    option.quality = quality;
  }
   return await  cloudinary.uploader.upload(file.tempFilePath,option)
}






// imgfile upload on cloudinary 
const imgfile = async (req,res) => {
  try {
     
  const {name ,email ,tags} = req.body;
   const {file} = req.files;
   
   const supportedtypes = [".jpg" , ".jpeg" , ".png" ,".gif"];
   const filetype = path.extname(file.name).toLowerCase();
   const type = supportedtypes.includes(filetype);

   if(!type){
     return res.status(400).json({
      success : false,
      message : "file type not supported for this cloud",
     })
   }

   const  responce = await fileuploadtocloud(file,"Media-files");
   console.log(responce);


   const filedata = await File.create({
    name , tags , email , fileurl : responce.secure_url
   })

   res.status(200).json({
    success : true,
    filedata  : filedata,
    message : "file upload successfully on cloud"
    
   })
  } catch (error) {

    res.status(500).json({
      success : false,
      message : error.message,
    
    }) 
  }
}

// vidupload  on clodinary

const vidfile = async (req,res) => {
      try {
        const {name,tags,email}  = req.body;
        const {file} = req.files

        const supportedtypes = [".mp4",".mov",".mpeg",".mpg"];
        const filetype = path.extname(file.name);
        const type = supportedtypes.includes(filetype);
        if(!type){
         res.status(400).json({
          success : false ,
          message : "file type not supported for this  cloud"
         })
        }
        const responce = await fileuploadtocloud(file ,"Media-files");
        const filedata = await File.create({
          name , tags , email , fileurl : responce.secure_url,
        })

        res.status(200).json({
          success : true,
          filedata : filedata,
          message : "file uploaded succeessfully"
        })
      } catch (error) {
        res.status(500).json({
        success : false ,
        message : error.message,

        })
      }
}


// upload on clodinary  compress img 
const imgcmp = async (req,res) => {
    try {
      const {file} = req.files;
      const {name ,email , tags} = req.body;

      const supportedtypes = [".jpg" , ".jpeg" , ".png" , ".gif" ,".webp"]
      const filetype = path.extname(file.name);
      const type = supportedtypes.includes(filetype);
      if(!type){
        res.status(400).json({
          success: false,
          message : "file type not supported"
        })
      }
      const responce  = await fileuploadtocloud(file,"Media-files",60);
      const filedata = await File.create({
        name,
        email,
        tags,
        fileurl : responce.secure_url,
      })  
      
      res.status(200).json({
        success : true,
        data : filedata,
        message : "file uploaded on cloud successfully"
      })

    } catch (error) {
      res.status(500).json({
        success : false ,
        message : error.message,
      }) 
    }
}

module.exports = {localfileupload , imgfile , vidfile ,imgcmp};