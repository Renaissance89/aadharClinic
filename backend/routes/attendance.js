const express = require('express')
const db = require('../db')
const utils = require('../utils')
const { request } = require('http')
const { start } = require('repl')

const router = express.Router()

router.post('/add/:pId',(request,response)=>{
    const {pId}= request.params
    const {id, title, day, end}  = request.body
    const statement = `insert into attendance(id,title,day,end,pid) values('${id}', '${title}', (STR_TO_DATE('${day}', '%Y-%m-%dT%H:%i:%s')),(STR_TO_DATE('${end}', '%Y-%m-%dT%H:%i:%s')), '${pId}')`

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

router.delete('/deleteAttendance/:title',(request,response)=>{
  const {title}= request.params
  const statement = `delete  from attendance where title = '${title}'`

  db.query(statement, (error, dbResult) => {
      response.send(utils.createResult(error, dbResult))
    })
})






module.exports = router