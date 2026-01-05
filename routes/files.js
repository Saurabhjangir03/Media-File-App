const express = require("express");
const router = express.Router();

const {localfileupload ,imgfile ,vidfile ,imgcmp} = require("../controllers/fileupload");

router.post("/localfile" ,localfileupload);
router.post("/imgfile" , imgfile);
router.post("/vidfile" , vidfile);
router.post("/imgcmp" , imgcmp);


module.exports = router;