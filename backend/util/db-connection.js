const mysql = require("mysql2");
const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"mysqlmohit@123",
    database:"restaurant-orders"
});
db.connect((err)=>{
    if(err){
        console.error(err);
    }
    console.log("Database connected");
    let userTable = `CREATE TABLE IF NOT EXISTS orders
    (
        id INT PRIMARY KEY AUTO_INCREMENT,
        dish VARCHAR(255) NOT NULL,
        price INT NOT NULL,
        tableNo INT CHECK (tableNo BETWEEN 1 AND 3),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`;
    db.query(userTable, (err)=>{
        if(err){
            console.error(err);
            db.end();
            return;
        };
        console.log("User table created");
    });
});
module.exports = db;