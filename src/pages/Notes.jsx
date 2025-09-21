
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import NotesIcon from '@mui/icons-material/Notes';

export default function Notes() {
  return (
    <Card sx={{ minWidth: 275, mb: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <NotesIcon color="primary" /> Meeting Notes & Summaries
        </Typography>
        <Typography sx={{ mt: 2 }} color="text.secondary">
          This is where meeting notes and summaries will appear.
        </Typography>
      </CardContent>
    </Card>
  );
}