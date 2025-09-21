
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import EditNoteIcon from '@mui/icons-material/EditNote';

export default function TextPad() {
  return (
    <Card sx={{ minWidth: 275, mb: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EditNoteIcon color="primary" /> Collaborative Text Pad
        </Typography>
        <Typography sx={{ mt: 2 }} color="text.secondary">
          This is where the collaborative text pad will be implemented.
        </Typography>
      </CardContent>
    </Card>
  );
}