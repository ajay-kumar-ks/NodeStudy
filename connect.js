const mysql = require("mysql2");

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password"
});
con.connect((err) => {
    if (err) {
        console.log("Error connecting: ", err.stack);
        return;
    }
    console.log("Connected to MySQL server");
    con.query('CREATE DATABASE IF NOT EXISTS collegeDB', (err, result) => {
        if (err) throw err;
        // console.log("Database created or already exists.");
        con.end();
    });
});

module.exports = con;