const con = require('./con');

const cr_table = `
CREATE TABLE IF NOT EXISTS student (
   rollno INT PRIMARY KEY,
   name VARCHAR(15)
)
`;

con.query(cr_table, (err) => {
    if (err) throw err;
    console.log('Student table created successfully');
    con.end(); 
});
