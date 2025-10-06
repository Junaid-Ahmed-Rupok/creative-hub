const express = require('express');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const { db, initializeDatabase } = require('./database');

const app = express();
const port = process.env.PORT || 3000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir)
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});
const upload = multer({ storage: storage });

// Initialize database
initializeDatabase();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Poetry routes
app.get('/poetry', (req, res) => {
    db.all('SELECT * FROM poetry ORDER BY date DESC', (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        res.json(rows);
    });
});

app.post('/poetry', (req, res) => {
    const { title, content, date, tags } = req.body;
    
    if (!title || !content || !date) {
        return res.status(400).send('Title, content, and date are required');
    }
    
    db.run('INSERT INTO poetry (title, content, date, tags) VALUES (?, ?, ?, ?)', 
        [title, content, date, tags], function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            res.status(201).json({ id: this.lastID });
        });
});

app.get('/poetry/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM poetry WHERE id = ?', [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        if (!row) {
            return res.status(404).send('Poetry not found');
        }
        res.json(row);
    });
});

app.put('/poetry/:id', (req, res) => {
    const id = req.params.id;
    const { title, content, date, tags } = req.body;
    
    if (!title || !content || !date) {
        return res.status(400).send('Title, content, and date are required');
    }
    
    db.run('UPDATE poetry SET title = ?, content = ?, date = ?, tags = ? WHERE id = ?', 
        [title, content, date, tags], function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            if (this.changes === 0) {
                return res.status(404).send('Poetry not found');
            }
            res.status(200).send('Poetry updated successfully');
        });
});

app.delete('/poetry/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM poetry WHERE id = ?', id, function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        if (this.changes === 0) {
            return res.status(404).send('Poetry not found');
        }
        res.status(200).send('Poetry deleted successfully');
    });
});

// Songs routes
app.get('/songs', (req, res) => {
    db.all('SELECT * FROM songs ORDER BY id DESC', (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        res.json(rows);
    });
});

app.post('/songs', upload.single('audio'), (req, res) => {
    const { title, lyrics, composer, singer } = req.body;
    const audio_file_path = req.file ? req.file.path : null;
    
    if (!title || !lyrics) {
        return res.status(400).send('Title and lyrics are required');
    }
    
    db.run('INSERT INTO songs (title, lyrics, composer, singer, audio_file_path) VALUES (?, ?, ?, ?, ?)', 
        [title, lyrics, composer, singer, audio_file_path], function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            res.status(201).json({ id: this.lastID });
        });
});

app.get('/songs/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM songs WHERE id = ?', [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        if (!row) {
            return res.status(404).send('Song not found');
        }
        res.json(row);
    });
});

app.put('/songs/:id', upload.single('audio'), (req, res) => {
    const id = req.params.id;
    const { title, lyrics, composer, singer } = req.body;
    const audio_file_path = req.file ? req.file.path : null;
    
    if (!title || !lyrics) {
        return res.status(400).send('Title and lyrics are required');
    }
    
    // First get the current song to check if there's an existing audio file
    db.get('SELECT audio_file_path FROM songs WHERE id = ?', [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        
        // If there's an existing audio file and a new one is uploaded, delete the old one
        if (row && row.audio_file_path && req.file) {
            fs.unlink(row.audio_file_path, (err) => {
                if (err) console.error('Error deleting old audio file:', err);
            });
        }
        
        // Update the song record
        const updateQuery = audio_file_path 
            ? 'UPDATE songs SET title = ?, lyrics = ?, composer = ?, singer = ?, audio_file_path = ? WHERE id = ?'
            : 'UPDATE songs SET title = ?, lyrics = ?, composer = ?, singer = ? WHERE id = ?';
        
        const params = audio_file_path 
            ? [title, lyrics, composer, singer, audio_file_path, id]
            : [title, lyrics, composer, singer, id];
        
        db.run(updateQuery, params, function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            if (this.changes === 0) {
                return res.status(404).send('Song not found');
            }
            res.status(200).send('Song updated successfully');
        });
    });
});

app.delete('/songs/:id', (req, res) => {
    const id = req.params.id;
    
    // First get the audio file path if it exists
    db.get('SELECT audio_file_path FROM songs WHERE id = ?', id, (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        
        if (row && row.audio_file_path) {
            // Delete the audio file
            fs.unlink(row.audio_file_path, (err) => {
                if (err) console.error('Error deleting audio file:', err);
            });
        }
        
        // Then delete the record from the database
        db.run('DELETE FROM songs WHERE id = ?', id, function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            if (this.changes === 0) {
                return res.status(404).send('Song not found');
            }
            res.status(200).send('Song deleted successfully');
        });
    });
});

// Stories routes
app.get('/stories', (req, res) => {
    db.all('SELECT * FROM stories ORDER BY date DESC', (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        res.json(rows);
    });
});

app.post('/stories', (req, res) => {
    const { title, content, date, tags } = req.body;
    
    if (!title || !content || !date) {
        return res.status(400).send('Title, content, and date are required');
    }
    
    db.run('INSERT INTO stories (title, content, date, tags) VALUES (?, ?, ?, ?)', 
        [title, content, date, tags], function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            res.status(201).json({ id: this.lastID });
        });
});

app.get('/stories/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM stories WHERE id = ?', [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        if (!row) {
            return res.status(404).send('Story not found');
        }
        res.json(row);
    });
});

app.put('/stories/:id', (req, res) => {
    const id = req.params.id;
    const { title, content, date, tags } = req.body;
    
    if (!title || !content || !date) {
        return res.status(400).send('Title, content, and date are required');
    }
    
    db.run('UPDATE stories SET title = ?, content = ?, date = ?, tags = ? WHERE id = ?', 
        [title, content, date, tags], function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            if (this.changes === 0) {
                return res.status(404).send('Story not found');
            }
            res.status(200).send('Story updated successfully');
        });
});

app.delete('/stories/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM stories WHERE id = ?', id, function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send('Internal Server Error');
        }
        if (this.changes === 0) {
            return res.status(404).send('Story not found');
        }
        res.status(200).send('Story deleted successfully');
    });
});

// Search routes
app.get('/search/poetry/:query', (req, res) => {
    const query = req.params.query;
    db.all('SELECT * FROM poetry WHERE title LIKE ? OR content LIKE ? OR tags LIKE ?', 
        [`%${query}%`, `%${query}%`, `%${query}%`], (err, rows) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            res.json(rows);
        });
});

app.get('/search/songs/:query', (req, res) => {
    const query = req.params.query;
    db.all('SELECT * FROM songs WHERE title LIKE ? OR lyrics LIKE ? OR composer LIKE ? OR singer LIKE ?', 
        [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`], (err, rows) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            res.json(rows);
        });
});

app.get('/search/stories/:query', (req, res) => {
    const query = req.params.query;
    db.all('SELECT * FROM stories WHERE title LIKE ? OR content LIKE ? OR tags LIKE ?', 
        [`%${query}%`, `%${query}%`, `%${query}%`], (err, rows) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Internal Server Error');
            }
            res.json(rows);
        });
});

// Start the server
app.listen(port, () => {
    console.log(`Creative Hub server running at http://localhost:${port}`);
});