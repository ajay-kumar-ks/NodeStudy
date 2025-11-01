const con = require('./connect.js');

const cr_table = `
CREATE TABLE IF NOT EXISTS collegeDB.students (
   rollno INT PRIMARY KEY,
   name VARCHAR(15),age INT,course VARCHAR(30)
)
`;

con.query(cr_table, (err) => {
    if (err) throw err;
    console.log('Student table created successfully');
    con.end(); 
});
