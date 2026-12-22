/**
 * "StAuth10244: I Taeyoung Hwang, 000855719 certify that this material is my original work. 
 *  No other person's work has been used without due acknowledgement. I have not made my work available to anyone else."
 */

const express = require('express');
const redis = require('redis');
const cors = require('cors'); // For the cors error

const BACKEND = express(); //An object to deal with server requests
const PORT = 3001; //Port 3001
const KEY = "task_key"; //Key for redis 

BACKEND.use(cors());
BACKEND.use(express.json());

/**
 * Reids connection
 */

const client = redis.createClient({
    username: 'default', // These are written here for assignment purposes
    password: '1234',
    socket:{
        host:'prime-plucky-bead-27075.db.redis.io',
        port: 14676
    }
});

client.on('error',(err)=>console.error("Problem with Redis", err));

async function initServer(){
    await client.connect();
    await client.set(KEY,JSON.stringify([])); //Creates an empty redis data which stores an empty array stringify

    //GET request for '/load'
    BACKEND.get('/load',async(req,res)=>{
        try{
            const data = await client.get(KEY);
            const todoList = data ? JSON.parse(data) : []; //If data is there, parse it if not, empty array
            res.json(todoList);
        } catch(err){
            res.status(500).json({error:"Unable to get todo list"});
        }
    });

    //Post request for saving '/save'
    BACKEND.post('/save',async(req, res)=>{
        try{
            const task = req.body;
            await client.set(KEY, JSON.stringify(task));
            res.json({status: 'save successful'});
        } catch(err){
            res.status(500).json({error: 'Saved failed'});
        }
    });
    
    //Clear logic by using get to replace the data with empty arr for '/clear'
    BACKEND.get('/clear',async(req,res)=>{
        try{
            await client.set(KEY,JSON.stringify([])); //Empty array to string
            res.json({status: 'clear successful'});
        } catch(err){
            res.status(500).json({error: 'Failed to clear the task'});
        }
    });

    BACKEND.listen(PORT, ()=>{
        console.log(`Server started on port: ${PORT} `);
    });
}

initServer();



