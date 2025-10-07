require('dotenv').config();
const express=require('express');
const cors=require('cors');

const db= require('./db');

const app=express();
const PORT=process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('server is running ');
} );



// ✅ POST route to save textarea content 
app.post('/api/save', (req, res) => {
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }

  const sql = 'INSERT INTO notes (content) VALUES (?)';

  db.query(sql, [content], (err, result) => {
    if (err) {
      console.error('Error inserting data:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Note saved successfully!', id: result.insertId });
  });
});


// Get note by ID
app.get('/api/note/:id', (req, res) => {
  const noteId = req.params.id;  

  const sql = 'SELECT * FROM notes WHERE id = ?';

  db.query(sql, [noteId], (err, result) => {
    if (err) {
      console.error('Error fetching note:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (result.length === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.status(200).json({ note: result[0].content });
  });
});




app.listen(PORT, () =>{
    console.log(`server started on http://localhost:${PORT}`);
});