const express = require("express");
const db = require("../db");
const utils = require("../utils");
const config = require("../config");
const jwt = require("jsonwebtoken");
const { request, response } = require("express");
const multer = require("multer");
const fs = require("fs");

const upload = multer({
  dest: "/Users/macbook/Desktop/Adhar/rajesh-karadkar_aadhar/backend/routes/images",
});

const router = express.Router();

router.get("/image/:fileName", (request, response) => {
  const { fileName } = request.params;
  // const file= fs.readFileSync(__dirname+` '\'videos`+fileName)
  const file = fs.readFileSync(__dirname + `\/images\/` + fileName);
  response.send(file);
});

router.post(
  "/image/:patientId",
  upload.single("image"),
  (request, response) => {
    const { patientId } = request.params;
    const fileName = request.file.filename;
    const statement = `update patient set image = '${fileName}' where patientId='${patientId}'`;
    db.query(statement, (error, data) => {
      response.send(utils.createResult(error, data));
    });
  }
);
router.post("/deleteImage/:id", (request, response) => {
  const { id, name } = request.params;
  const statement = `update patient set image = null where patientId = ${id}`;
  db.query(statement, (error, data) => {
    if (error) {
      response.send(utils.createResult(error, data));
    } else {
      response.send(utils.createResult(error, data));
    }
  });
});

router.post("/signup", (request, response) => {
  const {
    Name,
    Age,
    Address,
    Disease,
    Treatment,
    Treatment_Plan,
    day,
    day1,
    time,
    time1,
    date,
    session,
    review,
    History,
    Points,
    Phone,
    startDate,
    endDate,
    rId,
    clinic,
    casePaperNO,
  } = request.body;
  const statement = `insert into patient (Name, Age,Address , Disease, Treatment,Treatment_Plan,day,day1,time,time1,date,session,
      review,History,Points,Phone,startDate,endDate,rId,clinic,casePaperNo) values(
      '${Name}', '${Age}', '${Address}', '${Disease}', '${Treatment}', '${Treatment_Plan}', '${day}', '${day1}', '${time}',
       '${time1}', '${date}','${session}', '${review}', '${History}', '${Points}', '${Phone}', "${startDate}", "${endDate}","${rId}","${clinic}","${casePaperNO}")`;

  db.query(statement, (error, dbResult) => {
    // const result = utils.createResult(error, dbResult)
    // response.send(result)
    console.log(error);
    console.log(statement);
    response.send(utils.createResult(error, dbResult));
  });
});

router.post("/addDate/:id", (request, response) => {
  const { start, end } = request.body;
  const id = request.params;
  const statement = `insert into date (id,startDate,endDate) values('${id}',
        '${start}', '${end}')`;

  db.query(statement, (error, dbResult) => {
    // const result = utils.createResult(error, dbResult)
    // response.send(result)
    response.send(utils.createResult(error, dbResult));
  });
});

router.post("/signup1", (request, response) => {
  const { Name, Age } = request.body;

  const statement = `insert into patient (Name, Age) values(
        '${Name}', '${Age}')`;

  db.query(statement, (error, dbResult) => {
    // const result = utils.createResult(error, dbResult)
    // response.send(result)
    response.send(utils.createResult(error, dbResult));
  });
});

// router.get('/patientData', ( request,response) => {
//   // const userId = request.body.userId
//   const statement = ` select DATE_FORMAT(startDate,'%y/%m/%d') As startDate,DATE_FORMAT(endDate,'%y/%m/%d') As endDate, Name, Age,Address , Disease, Treatment,Treatment_Plan,day,day1,time,time1,date,session,
//     review,History,Points,Phone from patient `
//    // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
//    //         on a.id = u.id  where a.id = ${request.userId} `
//    db.query(statement, (error, dbResult) => {
//      response.send(utils.createResult(error, dbResult))
//    })
//  })

//  router.get('/patientData', ( request,response) => {
//   // const userId = request.body.userId
//   const statement = ` select  * from patient `
//    // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
//    //         on a.id = u.id  where a.id = ${request.userId} `
//    db.query(statement, (error, dbResult) => {
//      response.send(utils.createResult(error, dbResult))
//    })
//  })

router.get("/patientData", (request, response) => {
  // const userId = request.body.userId
  const statement = ` SELECT patientId,p.name,Address,Age,Disease,Day,Time,Time1,Day1,Treatment,Treatment_Plan,Date,session,review,rBefore,after,History,Points,Phone ,image,startDate,createdAt,clinic,casePaperNO,endDate,r.name as Name,r.rId as rId, r.amount as rAmount FROM patient p left JOIN referral r ON p.rId = r.rId; `;
  // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
  //         on a.id = u.id  where a.id = ${request.userId} `
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/patientDataLimited", (request, response) => {
  // const userId = request.body.userId
  const statement = ` SELECT p.casePaperNo,p.name,p.Address,p.Phone,r.name as referrer FROM patient p left JOIN referral r ON p.rId = r.rId;`
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/patientData/:startDate/:endDate", (request, response) => {
  // const userId = request.body.userId
  const { startDate, endDate } = request.params;
  const statement = ` SELECT patientId,p.name,Address,Age,Disease,Day,Time,Time1,Day1,Treatment,Treatment_Plan,Date,session,review,rBefore,after,History,Points,Phone ,image,startDate,createdAt,clinic,casePaperNO,endDate,r.name as Name,r.rId as rId, r.amount as rAmount FROM patient p left JOIN referral r ON p.rId = r.rId where (startDate between "${startDate}" and "${endDate}") or (endDate between "${startDate}" and "${endDate}") `;
  // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
  //         on a.id = u.id  where a.id = ${request.userId} `
  db.query(statement, (error, dbResult) => {
    console.log(statement);
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/name", (request, response) => {
  // const userId = request.body.userId
  const Name = request.body.Name;
  console.log(this.Name);
  const statement = ` select * from patient where Name='${Name}' `;

  console.log(statement);
  // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
  //         on a.id = u.id  where a.id = ${request.userId} `
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
    console.log(dbResult);
  });
});

router.get("/count", (request, response) => {
  const statement = `SELECT COUNT(patientId) as count FROM patient;`;
  db.query(statement, (error, patient) => {
    const p = patient[0];
    const token = jwt.sign({ patientId: p["patientId"] }, config.secret);
    response.send(
      utils.createResult(error, {
        count: p["count"],
        token: token,
      })
    );
  });
});

router.delete("/delete/:id", (request, response) => {
  const { id } = request.params;
  const statement = `DELETE FROM patient where patientId=${id};`;
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
    // console.log(dbResult)
  });
});

router.put("/update-patient/:id", (request, response) => {
  const { id } = request.params;
  const {
    Name,
    Age,
    Address,
    Disease,
    Treatment,
    Treatment_Plan,
    day,
    day1,
    time,
    time1,
    date,
    session,
    review,
    History,
    Points,
    Phone,
    startDate,
    endDate,
    clinic,
    casePaperNO,
  } = request.body;

  const statement = `update patient  set Name= '${Name}', Age='${Age}', Address ='${Address}', Disease='${Disease}',
       Treatment='${Treatment}',Treatment_Plan='${Treatment_Plan}',day='${day}',day1='${day1}',time='${time}',time1= '${time1}',
          date='${date}',session='${session}',review='${review}',History='${History}',Points='${Points}',Phone='${Phone}',
          startDate='${startDate}',endDate='${endDate}',clinic='${clinic}',casePaperNO='${casePaperNO}'
        WHERE patientId=${id}`;
  db.query(statement, (error, data) => {
    if (error) {
      response.send(utils.createResult(error, data));
    } else {
      response.send(utils.createResult(error, data));
    }
  });
});

router.get("/Treatment", (request, response) => {
  // const userId = request.body.userId
  const statement = ` select * from treatment `;
  // const statement = ` select   a.addressId, a.state, a.district, a.address, u.firstName from users u INNER JOIN address a
  //         on a.id = u.id  where a.id = ${request.userId} `
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.put("/endDate/:pId", (request, response) => {
  const { pId } = request.params;
  const { end } = request.body;
  const statement = `update patient set endDate = '${end}' where patientId=${pId}`;

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/monthlyPatientCount/:month", (request, response) => {
  const { month } = request.params;
  const y = request.params.month.substring(0, 4);
  const m = request.params.month.substring(5, 7);
  let end;

  const start = request.params.month + "-01";
  if (
    m == "01" ||
    m == "03" ||
    m == "05" ||
    m == "07" ||
    m == "08" ||
    m == "10" ||
    m == "12"
  ) {
    end = request.params.month + "-31";

    const statement = `SELECT 
    p.Name,
    p.casePaperNo,
    p.Phone,
    p.startDate,
    COUNT(a.title) AS title_count
FROM 
    patient p
INNER JOIN 
    attendance a ON p.patientId = a.pId AND (a.title LIKE '%p%' OR a.title LIKE '%P%')
GROUP BY 
    p.patientId, p.Name, p.Phone, p.startDate
HAVING
 startDate between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);
`;
    console.log(statement);

    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  } else if (m == "02") {
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
      end = request.params.month + "-29";

      const statement = `SELECT 
    p.Name,
    p.casePaperNo,
    p.Phone,
    p.startDate,
    COUNT(a.title) AS title_count
FROM 
    patient p
INNER JOIN 
    attendance a ON p.patientId = a.pId AND (a.title LIKE '%p%' OR a.title LIKE '%P%')
GROUP BY 
    p.patientId, p.Name, p.Phone, p.startDate
HAVING
 startDate between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);
`;

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    } else {
      end = request.params.month + "-28";

      const statement = `SELECT 
    p.Name,
    p.casePaperNo,
    p.Phone,
    p.startDate,
    COUNT(a.title) AS title_count
FROM 
    patient p
INNER JOIN 
    attendance a ON p.patientId = a.pId AND (a.title LIKE '%p%' OR a.title LIKE '%P%')
GROUP BY 
    p.patientId, p.Name, p.Phone, p.startDate
HAVING
 startDate between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);
`;

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    }
  } else {
    end = request.params.month + "-30";

    const statement = `SELECT 
    p.Name,
    p.casePaperNo,
    p.Phone,
    p.startDate,
    COUNT(a.title) AS title_count
FROM 
    patient p
INNER JOIN 
    attendance a ON p.patientId = a.pId AND (a.title LIKE '%p%' OR a.title LIKE '%P%')
GROUP BY 
    p.patientId, p.Name, p.Phone, p.startDate
HAVING
 startDate between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);
`;
    console.log(statement);
    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  }
});

router.get("/dailyPatientCount/:date", (request, response) => {
  const { date } = request.params;

      //   const statement = 
      //       `SELECT
      //     p.patientId,
      //     p.Name,
      //     p.casePaperNo,
      //     p.Phone,
      //     p.startDate,
      //     COUNT( a2.title) AS title_count
      // FROM patient p

      // -- 1️⃣ Filter: patient present today
      // INNER JOIN attendance a1
      //     ON p.patientId = a1.pId
      //     AND a1.day = '${date}'
      //     AND TRIM(a1.title) IN ('P','p')

      // -- 2️⃣ Count: all P/p till today
      // LEFT JOIN attendance a2
      //     ON p.patientId = a2.pId
      //     AND a2.day <= '${date}'
      //     AND TRIM(a2.title) IN ('P','p')

      // WHERE
      //     p.startDate <= '${date}'

      // GROUP BY
      //     p.patientId,
      //     p.Name,
      //     p.casePaperNo,
      //     p.Phone,
      //     p.startDate;`
const statement = `SELECT
p.patientId,
p.Name,
p.casePaperNo,
p.Phone,
p.startDate,
(
    SELECT COUNT(*)
    FROM attendance a2
    WHERE a2.pId = p.patientId
      AND a2.day <= '${date}'
      AND TRIM(a2.title) IN ('P','p')
) AS title_count,
(
    SELECT COUNT(*)
    FROM attendance a3
     WHERE a3.pId = p.patientId
        AND a3.day = '${date}'
        AND TRIM(a3.title) IN ('P', 'p')
) AS present_count
FROM patient p
WHERE p.startDate <= '${date}'
AND EXISTS (
SELECT 1
FROM attendance a1
WHERE a1.pId = p.patientId
  AND a1.day = '${date}'
  AND TRIM(a1.title) IN ('P','p')
);
`
  db.query(statement, [date], (error, dbResult) => {
    console.log(statement);
    response.send(utils.createResult(error, dbResult));
  });
});

module.exports = router;
