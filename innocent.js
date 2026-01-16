import express from 'express';
import mysql from 'mysql2';
const app=express();
app.use(express.json());

const db=mysql.createConnection({
host:'localhost',
    user : 'root',
    password : '',
    database:'innocent',
});
 db.connect((err)=>{
    if(err){ 
        ConstantSourceNode.error ('error connecting to mysql:',err.message);
        return;

    }
    console.log('connected to mysql database');

 });

