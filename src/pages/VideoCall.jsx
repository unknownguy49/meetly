
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import VideocamIcon from '@mui/icons-material/Videocam';

export default function VideoCall() {
  return (
    <Card sx={{ minWidth: 275, mb: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <VideocamIcon color="primary" /> Video Call
        </Typography>
        <Typography sx={{ mt: 2 }} color="text.secondary">
          This is where the video call UI will go.
        </Typography>
      </CardContent>
    </Card>
  );
}