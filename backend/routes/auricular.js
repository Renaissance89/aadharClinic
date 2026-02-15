const express = require("express");
const db = require("../db");
const utils = require("../utils");
const config = require("../config");
const { request, response } = require("express");
const multer = require("multer");
const fs = require("fs");

const upload = multer({ dest: "/Users/macbook/Desktop/-/rajesh-karadkar_aadhar/backend/routes/auricularImages" });

const router = express.Router();

router.get("/image/:fileName", (request, response) => {
  const { fileName } = request.params;
  // const file= fs.readFileSync(__dirname+` '\'videos`+fileName)
  const file = fs.readFileSync(__dirname + `/auricularImages/` + fileName);
  response.send(file);
});

router.get('/bodyPartsData', ( request,response) => {
    // const userId = request.body.userId
    const statement = ` SELECT * from Auricular `
     // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
     //         on a.id = u.id  where a.id = ${request.userId} `
     console.log(statement)
     db.query(statement, (error, dbResult) => {
       response.send(utils.createResult(error, dbResult))
     })
   })

router.post(
  "/image/:imageName",
  upload.single("image"),
  (request, response) => {
    const fileName = request.file.filename;
    const { imageName } = request.params;
    const statement = `insert into Auricular(image,name) values ('${fileName}','${imageName}')`;
    console.log(statement);
    db.query(statement, (error, data) => {
      response.send(utils.createResult(error, data));
    });
  }
);

module.exports = router;
