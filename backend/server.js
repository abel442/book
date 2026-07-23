const express = require('express');
const cors = require('cors');
const mysql = require('mysql');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'pino123',
    database:'api_con'
});


db.connect((err)=>{
    if(err){
        console.log(err);
    } else {
        console.log("Connected to MySQL");
    }
});


// app.get("/api/student", (req,res)=>{

//     const sql = "SELECT * FROM api_con.student;";

//     db.query(sql,(err,data)=>{

//         if(err){
//             return res.json(err);
//         }

//         return res.json(data);
//     });

// });
// app.put("/update",(req,res)=>{
//     const sql = ""
//     const sql = "UPDATE student SET name = ?, email = ? WHERE id = ?";
//       const values=[
//          req.body.name,
//          req.body.email
         
//       ]
//       const id = req.body.id;
//       db.query(sql,[...values,id],(err,data)=>{
//         if(err){
//             return res.json(err);
//         }
//         return res.json("Student has been updated successfully");
//       },



// app.listen(8081,()=>{
//     console.log('Server is running on port 8081');
// });