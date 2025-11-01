const con = require('./connect.js');

const sql = `
UPDATE collegeDB.students SET name = 'ajay kumar ks' WHERE rollno = 1
`;

con.query(sql, (err,res) => {
    if (err) throw err;
    if(res.affectedRows)
      console.log('Data updated successfully');
    else
      console.log('no changes affected')
    con.end(); 
});
