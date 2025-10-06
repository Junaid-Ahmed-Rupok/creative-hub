const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Initialize database
const db = new sqlite3.Database(path.join(__dirname, 'creative_hub.db'));

function initializeDatabase() {
    db.serialize(() => {
        // Poetry table
        db.run(`CREATE TABLE IF NOT EXISTS poetry (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            date TEXT NOT NULL,
            tags TEXT
        )`);

        // Songs table
        db.run(`CREATE TABLE IF NOT EXISTS songs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            lyrics TEXT NOT NULL,
            composer TEXT,
            singer TEXT,
            audio_file_path TEXT
        )`);

        // Stories table
        db.run(`CREATE TABLE IF NOT EXISTS stories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            date TEXT NOT NULL,
            tags TEXT
        )`);
        
        console.log('Database initialized successfully');
    });
}

module.exports = { db, initializeDatabase };