const mysql = require('mysql2')


const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'patientdata1'
  })
module.exports = pool