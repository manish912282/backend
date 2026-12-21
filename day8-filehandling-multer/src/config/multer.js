const multer=require("multer");
//disk storage for local
//const storage = multer.diskStorage({...})

 const storageforlocal=multer.diskStorage({
    destination:(req ,file,cb)=>{
        cb(null,"uploads/")
    },
    filename:(req ,file,cb)=>{
        cb(null,Date.now() + "-" + file.originalname)
    }
 })

//for server storsge
const storageforservers = multer.memoryStorage()
const upload=multer({storage:storageforservers})
module.exports=upload