const multer=require('multer'); const path=require('path');
const storage=multer.diskStorage({destination:(req,file,cb)=>cb(null,'uploads/'),filename:(req,file,cb)=>cb(null,Date.now()+path.extname(file.originalname).toLowerCase())});
module.exports=multer({storage,fileFilter:(req,file,cb)=>{if(/^image\/(jpeg|png|gif|webp)$/.test(file.mimetype)) cb(null,true); else cb(new Error('Only image files are allowed'));},limits:{fileSize:5*1024*1024}});
