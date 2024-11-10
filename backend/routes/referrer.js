const express = require('express')
const db = require('../db')
const utils = require('../utils')
const { request } = require('http')
const { start } = require('repl')

const router = express.Router()

router.post('/add',(request,response)=>{
    const {Name,percentage}  = request.body
    const statement = `insert into referral(name,amount,percentage) values('${Name}','${0}','${percentage}')`

    db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult))
      })
})
router.get('/all',(request,response)=>{
    const statement = `select * from referral `
  
    db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult))
      })
  })
  router.get('/percentage/:rId',(request,response)=>{
    const {rId}= request.params;
    const statement = `select rId,percentage from referral where rId=${rId}`
  
    db.query(statement, (error, dbResult) => {
        response.send(utils.createResult(error, dbResult))
      })
  })
router.get('/all/:pId',(request,response)=>{
  const {pId}= request.params
  const statement = `select * from referral where pid = '${pId}'`

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})

router.delete('/deleteReferral/:id',(request,response)=>{
  const {id}= request.params
  const statement = `delete  from referral where rId = '${id}'`
  console.log(statement);

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})

router.put('/updateReferral/:id',(request,response)=>{
  const {id}= request.params
  const {name,percentage} = request.body
  const statement = `update  referral set name='${name}', percentage='${percentage}' where rId = '${id}'`
  console.log(statement);

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})

router.put('/updateAmount/:id',(request,response)=>{
  const {id}= request.params
  const {amount} = request.body
  const statement = `update  referral set amount='${amount}' where rId = '${id}'`
  console.log(statement);

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})


router.put('/updatePercentageAmount/:id',(request,response)=>{
  const {id}= request.params
  const {percentage} = request.body
  const statement = `update  referral set percentage='${percentage}' where rId = '${id}'`
  console.log(statement);

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})












module.exports = router