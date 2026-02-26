import sqlite3 from 'sqlite3'
import {open} from 'sqlite'
import path from 'node:path'

async function viewAllUsers(){
    const db=await open({
        filename: path.join('database.db'),
        driver: sqlite3.Database
    })

    try{
        const users= await db.all(`
            SELECT *FROM users`)
        const displayUser=users.map(({id,email,password})=>{
            return {id,email,password}
        })
        console.table(displayUser) 
    }catch(err){
        console.error('Error fetching users:',err)
    }finally{
        await db.close()
    }
}

viewAllUsers()

async function viewAllMovies(){
    const db= await open({
        filename: path.join('database.db'),
        driver: sqlite3.Database
    })

    try{
        const movies =await db.all(`
            SELECT * FROM movies`
        )
        const displayMovies =movies.map(({id,title,watched,user_id})=>{
            return {id,title,watched,user_id}
        })
        console.table(displayMovies)
    }catch(err){
        console.error('Error fetching users:',err)
    }finally{
        await db.close()
    }
}

viewAllMovies()