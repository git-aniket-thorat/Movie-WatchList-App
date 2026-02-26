import sqlite3 from 'sqlite3'
import {open } from 'sqlite'
import path from 'node:path'

let db = null;

export async function getDatabaseConnection(){
    if (db) return db;
    
    const dbPath=path.join('database.db')
    db = await open({
        filename: dbPath,
        driver: sqlite3.Database
    })
    return db;
}