
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function TextPadContent() {
  const [text, setText] = useState('');
  return (
    <Box>
      {/* Removed smiley icon from here */}
      <Typography variant="h6" sx={{ mb: 2 }}>Collaborative Text Pad</Typography>
      <TextField
        multiline
        minRows={10}
        maxRows={20}
        fullWidth
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type your notes here..."
        sx={{ mb: 2 }}
      />
      <Button variant="contained" color="primary" disabled sx={{ mb: 3 }}>Share</Button>
    </Box>
  );
}
