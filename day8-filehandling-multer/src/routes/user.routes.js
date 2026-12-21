const express = require("express");
const upload = require("../config/multer");
const router = express.Router();

router.post("/file",upload.single("image"), (req, res) => {
    
    try{
        let body = req.body;
        let file = req.file;
        console.log(body)
        console.log(file)
        res.status(200).json({
            message:"user create successfully",
            body:body,
            file:file
        })
    }
    catch(error){
        return res.status(500).json({
            message:"internal server error"
        })
    }

});

module.exports = router;