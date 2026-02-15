const express = require('express')
const db = require('../db')
const utils = require('../utils')
const { request } = require('http')
const { start } = require('repl')

const router = express.Router()

router.post('/add/:pId',(request,response)=>{
    const {pId}= request.params
    const {id, title, day,amount, end,rId}  = request.body
    const statement = `insert into attendance(id,title,day,end,amount,pid,rId) values('${id}', '${title}', (STR_TO_DATE('${day}', '%Y-%m-%dT%H:%i:%s')),(STR_TO_DATE('${end}', '%Y-%m-%dT%H:%i:%s')),'${amount}', '${pId}','${rId}')`

    db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult))
      })
})

router.get('/all/:pId',(request,response)=>{
  const {pId}= request.params
  const statement = `select * from attendance where pid = '${pId}'`

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})

router.delete('/deleteAttendance/:id',(request,response)=>{
  const {id}= request.params
  const statement = `delete  from attendance where id = '${id}'`
  console.log(statement);

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})

router.get("/dayIncome/:day", (request, response) => {
  const { day } = request.params;
  const statement = `SELECT sum(amount) as count FROM attendance WHERE day="${day}";`;
  db.query(statement, (error, dbResult) => {
    response.send(utils.createResult(error, dbResult));
  });
});

router.get("/monthIncome/:month", (request, response) => {
  const { month } = request.params;
  const y = request.params.month.substring(0, 4);
  const m = request.params.month.substring(5, 7);
  let end;
  console.log(y)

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

    const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
    console.log(statement);

    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  } else if (m == "02") {
    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
      end = request.params.month + "-29";

      const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
      
      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    } else {
      end = request.params.month + "-28";

      const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;

      db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult));
      });
    }
  } else {
    end = request.params.month + "-30";

    const statement = `select sum(amount) as count from attendance where day between '${start}' and DATE_ADD('${end}',INTERVAL 0 DAY);`;
    console.log(statement);
    db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult));
    });
  }
});






module.exports = router