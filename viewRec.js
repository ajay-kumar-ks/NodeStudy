const con = require('./connect.js');

const sql = `
SELECT * FROM collegeDB.students
`;

con.query(sql, (err,result) => {
    if (err) throw err;
    console.log('Datas are',result);
    con.end(); 
});
