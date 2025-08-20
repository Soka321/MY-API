const bcrypt = require('bcrypt');
const cors = require('cors');
const express = require('express');
const pool = require('pg'); //database connection

const pool = new Pool({
    user : 'Postgres',
    host : 'localhost',
    database : 'MyDatabase',
    password : 'Gates03#',
    port : 5432
});
pool.connect();
 const app = express();
 app.use(cors()); 
 app.use(express.json());

 //get exhibitions
 app.get('/Exhibitions', async (req,res) =>{

    try{
        const result = await pool.query('Select * From Exhibition Returning *');
        res.status(201).send(result.rows); // sending all the rows from table

    }catch(error)
    {
        res.status(500).send("error getting Exhibitions"); // sending all the rows from table
        console.error("error with server!");
    }
 });

 app.get('/ArtPieces', async (req,res) =>{

    try{
        const result = await pool.query('Select * From ArtPiece Returning *');
        res.status(201).send(result.rows); // sending all the rows from table

    }catch(error)
    {
        res.status(500).send("error getting ArtPieces"); // sending all the rows from table
        console.error("error with server!");
    }
 });

 app.get('/Artists', async (req,res) =>{

    try{
        const result = await pool.query('Select * From Artist Returning *');
        res.status(201).send(result.rows); // sending all the rows from table

    }catch(error)
    {
        res.status(500).send("error getting Artists"); // sending all the rows from table
        console.error("error with server!");
    }
 });


 app.get('/Users', async (req,res) =>{

    try{
        const result = await pool.query('Select * From Users Returning *');
        res.status(201).send(result.rows); // sending all the rows from table

    }catch(error)
    {
        res.status(500).send("error getting Users"); // sending all the rows from table
        console.error("error with server!");
    }
 });

 // handles user login
 app.post('/Login', async (req,res)=>{
const {Email,Password}= req.body;
try{
    const result = await pool.query('Select * from Users where Email =$1 Returning *',[Email]);
    const User = result.rows[0];
    if(User && bcrypt.Compare(User.Password,Password))
    {
        res.status(200).send({ message : "Successfully Logged in",
    Role : User.Role,
Name : User.Name});
    }
    else{
        res.status(400).send("Login not Successfully, wrong Password or Email")
    }

}catch(error)
{
    res.status(500).json("Server error Please try again..");
    console.error("Server error Please try again..");
}

// adding







//Updating



//Deleting




//Merging

 })
 // listening for requests
 const port = 2025;
 app.listen(port,()=>{
console.log("Pep's Arts Listening to port ${Port}");

 });