const express = require("express");
const db = require("../db");
const utils = require("../utils");
const { request } = require("http");
const { start } = require("repl");

const router = express.Router();

router.post("/add", (request, response) => {
  const { Name, percentage } = request.body;
  const statement = `insert into referral(name,amount,percentage) values('${Name}','${0}','${percentage}')`;

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});
router.get("/all", (request, response) => {
  const statement = `select * from referral `;

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});
router.get("/percentage/:rId", (request, response) => {
  const { rId } = request.params;
  const statement = `select rId,percentage from referral where rId=${rId}`;

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});
router.get("/all/:pId", (request, response) => {
  const { pId } = request.params;
  const statement = `select * from referral where pid = '${pId}'`;

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/patientName/:rId", (request, response) => {
  const { rId } = request.params;
  const statement = `select patientId,name from patient where rId = '${rId}'`;

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.delete("/deleteReferral/:id", (request, response) => {
  const { id } = request.params;
  const statement = `delete  from referral where rId = '${id}'`;
  // console.log(statement);

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.put("/updateReferral/:id", (request, response) => {
  const { id } = request.params;
  const { name, percentage } = request.body;
  const statement = `update  referral set name='${name}', percentage='${percentage}' where rId = '${id}'`;
  // console.log(statement);

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.put("/updateAmount/:id", (request, response) => {
  const { id } = request.params;
  const { amount } = request.body;
  const statement = `update  referral set amount='${amount}' where rId = '${id}'`;
  // console.log(statement);

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.put("/updatePercentageAmount/:id", (request, response) => {
  const { id } = request.params;
  const { percentage } = request.body;
  const statement = `update  referral set percentage='${percentage}' where rId = '${id}'`;
  console.log(statement);

  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/monthIncomeReferrer/:month/:rId", (request, response) => {
  const { month, rId } = request.params;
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

    const statement = `select sum(attendance.amount*referral.percentage/100) as count from attendance INNER JOIN referral ON attendance.rId = referral.rId where  attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and referral.rId=${rId};`;
    //  console.log(statement);

    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  } else if (m == "02") {
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
      end = request.params.month + "-29";

      // const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
      const statement = `select sum(attendance.amount*referral.percentage/100) as count from attendance INNER JOIN referral ON attendance.rId = referral.rId where  attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and referral.rId=${rId};`;
      // console.log(statement);

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    } else {
      end = request.params.month + "-28";

      // const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
      const statement = `select sum(attendance.amount*referral.percentage/100) as count from attendance INNER JOIN referral ON attendance.rId = referral.rId where  attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and referral.rId=${rId};`;
      // console.log(statement);

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    }
  } else {
    end = request.params.month + "-30";

    // const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
    const statement = `select sum(attendance.amount*referral.percentage/100) as count from attendance INNER JOIN referral ON attendance.rId = referral.rId where  attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and  referral.rId=${rId};`;
    //  console.log(statement);
    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  }
});

router.get("/monthPatientReferrer/:month/:rId", (request, response) => {
  const { month, rId } = request.params;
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

    const statement = ` select patient.name,SUM(attendance.amount) as count from attendance 
 INNER JOIN patient ON attendance.pId = patient.patientId 
 WHERE attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and attendance.rId=${rId}
 GROUP BY patient.Name;
 `;
    console.log(statement);

    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  } else if (m == "02") {
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
      end = request.params.month + "-29";

      // const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
      const statement = ` select patient.name,SUM(attendance.amount) as count from attendance 
 INNER JOIN patient ON attendance.pId = patient.patientId 
 WHERE attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and attendance.rId=${rId}
 GROUP BY patient.Name;
 `;
      console.log(statement);

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    } else {
      end = request.params.month + "-28";

      // const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
      const statement = ` select patient.name,SUM(attendance.amount) as count from attendance 
 INNER JOIN patient ON attendance.pId = patient.patientId 
 WHERE attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and attendance.rId=${rId}
 GROUP BY patient.Name;
 `;
      console.log(statement);

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    }
  } else {
    end = request.params.month + "-30";

    // const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
    const statement = ` select patient.name,SUM(attendance.amount) as count from attendance 
 INNER JOIN patient ON attendance.pId = patient.patientId 
 WHERE attendance.day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY) and attendance.rId=${rId}
 GROUP BY patient.Name;
 `;
    console.log(statement);
    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  }
});

module.exports = router;
