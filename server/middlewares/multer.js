import multer from "multer";

const multerUpload = multer({
  limits: {
    fileSize: 1024 * 1024 * 10,
  },
});
const singleImage = multerUpload.single("img");
const singleAvatar = multerUpload.single("avatar");

const postImage = multerUpload.fields([
  { name: "attachments", maxCount: 1 },
]);
const singLeimage = multerUpload.fields([
  { name: "imgg", maxCount: 1 },
]);
const storyImage = multerUpload.fields([
  { name: "attach", maxCount: 1 },
]);

const attachmentsMulter = multerUpload.array("files", 5);

export { singleAvatar, attachmentsMulter,singleImage,postImage,singLeimage,storyImage };
