
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import DrawIcon from '@mui/icons-material/Draw';

export default function Whiteboard() {
  return (
    <Card sx={{ minWidth: 275, mb: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <DrawIcon color="primary" /> Collaborative Whiteboard
        </Typography>
        <Typography sx={{ mt: 2 }} color="text.secondary">
          This is where the whiteboard will be implemented.
        </Typography>
      </CardContent>
    </Card>
  );
}