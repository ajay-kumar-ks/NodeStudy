const con = require('./connect.js');

const sql = `
INSERT INTO collegeDB.students(rollno,name,age,course) VALUES (3,'rahul',23,'bca')
`;

con.query(sql, (err,res) => {
    if (err) throw err;
    if(res.affectedRows)
      console.log('inserted successfully');
    else
      console.log('no changes affected')
    con.end(); 
});
