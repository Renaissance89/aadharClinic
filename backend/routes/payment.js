const express = require('express')
const db = require('../db')
const utils = require('../utils')
const { request } = require('http')

const router = express.Router()

router.post('/add/:pId',(request,response)=>{
  const {pId}= request.params
  const {amount,day}  = request.body
  const statement = `insert into  payment (amount,day,pid) values('${amount}', '${day}', '${pId}')`
  console.log(statement);
  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})

router.get('/dayIncome/:day',(request,response)=>{
  const {day}= request.params
  const statement = `SELECT sum(amount) as count FROM payment WHERE day="${day}";`
  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})



module.exports = router






module.exports = router