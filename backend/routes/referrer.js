const express = require('express')
const db = require('../db')
const utils = require('../utils')
const { request } = require('http')
const { start } = require('repl')

const router = express.Router()

router.post('/add',(request,response)=>{
    const {Name}  = request.body
    const statement = `insert into referral(name,amount) values('${Name}','${0}')`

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
  const {name} = request.body
  const statement = `update  referral set name='${name}' where rId = '${id}'`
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











module.exports = router