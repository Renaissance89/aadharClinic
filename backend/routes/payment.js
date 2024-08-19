const express = require("express");
const db = require("../db");
const utils = require("../utils");
const { request } = require("http");

const router = express.Router();

router.post("/add/:pId", (request, response) => {
  const { pId } = request.params;
  const { amount, day } = request.body;
  const statement = `insert into  payment (amount,day,pid) values('${amount}', '${day}', '${pId}')`;
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/dayIncome/:day", (request, response) => {
  const { day } = request.params;
  const statement = `SELECT sum(amount) as count FROM payment WHERE day="${day}";`;
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/monthIncome/:month", (request, response) => {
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

    const statement = `select sum(amount) as count from payment where day between '${start}' and DATE_ADD('${end}',INTERVAL 1 DAY);`;

    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  } else if (m == "02") {
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
      end = request.params.month + "-29";

      const statement = `select sum(amount) as count from payment where day between '${start}' and DATE_ADD('${end}',INTERVAL 1 DAY);`;

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    } else {
      end = request.params.month + "-28";

      const statement = `select sum(amount) as count from payment where day between '${start}' and DATE_ADD('${end}',INTERVAL 1 DAY);`;

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    }
  } else {
    end = request.params.month + "-30";

    const statement = `select sum(amount) as count from payment where day between '${start}' and DATE_ADD('${end}',INTERVAL 1 DAY);`;
    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  }
});

module.exports = router;

module.exports = router;
