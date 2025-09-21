import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function NotesContent() {
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState([]);
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>Meeting Notes & To-Do</Typography>
      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField
          fullWidth
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Add a note or action item..."
        />
        <Button variant="contained" onClick={() => { if (note) { setNotes([...notes, note]); setNote(''); } }}>Add</Button>
      </Box>
      <List>
        {notes.map((n, i) => (
          <ListItem key={i}>
            <ListItemText primary={n} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
