const express = require('express')
const mysql = require('mysql')
const cors = require('cors')
const path = require('path')

const app = express()

app.use(express.static(path.join(__dirname, "public")))
app.use(cors())
app.use(express.json())

const port = 5000

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "employees"
})

app.post('/add_user', (req, res)=>{
    const sql = "INSERT INTO employeelist (`name`, `email`,`age`,`gender`) VALUES (?, ?, ?, ?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.age,
        req.body.gender
    ]
    db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to database.");
    });
    db.query(sql,values, (err, result)=>{
        if(err) return res.json({message: 'Something unexpected has occured'})
        return res.json({success: "Entry added successfully"})
    })
})

app.get('/employees', (req, res)=>{
    const sql = "SELECT * from employeelist";
    db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to database.");
    })
    db.query(sql, (err, result)=>{
        if(err) {
            console.error("MySQL Error:", err);
            return res.status(500).json({ message: 'Server error' });
        }
        return res.json(result);
    })  
})

app.get('/get_id/:id', (req, res)=>{
    const id = req.params.id;
    const sql = "SELECT * from employeelist where `id` = ?";
    db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to database.");
    })
    db.query(sql,[id], (err, result)=>{
        if(err) {
            console.error("MySQL Error:", err);
            return res.status(500).json({ message: 'Server error' });
        }
        return res.json(result);
    })  
})

app.post('/edit_user/:id', (req, res)=>{
    const id = req.params.id
    const sql = "UPDATE employeelist SET `name`=?, `email`=?, `age`=?, `gender`=? WHERE `id`=?";
    const values = [
        req.body.name,
        req.body.email,
        req.body.age,
        req.body.gender,
        id
    ]
    db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to database.");
    });
    db.query(sql,values, (err, result)=>{
        if(err) return res.json({message: 'Something unexpected has occured'})
        return res.json({success: "Entry added successfully"})
    })
})

app.delete('/delete/:id', (req, res)=>{
    const id = req.params.id
    const sql = "DELETE FROM employeelist WHERE `id`=?";
    const values = [
        id
    ]
    db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to database.");
    });
    db.query(sql,values, (err, result)=>{
        if(err) return res.json({message: 'Something unexpected has occured'})
        return res.json({success: "Entry added successfully"})
    })
})

app.listen(port, ()=>{
    console.log('listening')
})