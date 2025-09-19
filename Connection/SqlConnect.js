const mysql = require('mysql')

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Ka@141103',
  database: 'test'
})

connection.connect(err => {
  if (err) throw err
  console.log('Connected to MySQL!')
})

connection.query('SELECT * FROM stud;', (err, rows, fields) => {
  if (err) throw err
  console.log('Fetched Data From DB is:');
  for(let i=0;i<rows.length;i++)
  console.log(`${rows[i].id}---${rows[i].name}---${rows[i].address}`)
})

connection.end()
