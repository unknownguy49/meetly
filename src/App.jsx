import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import DrawIcon from '@mui/icons-material/Draw';
import EditNoteIcon from '@mui/icons-material/EditNote';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Paper from '@mui/material/Paper';
import { useState, useRef, useEffect } from 'react';
import PanToolAltIcon from '@mui/icons-material/PanToolAlt';
import BackHandIcon from '@mui/icons-material/BackHand';


import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const theme = createTheme({
  palette: {
    primary: { main: '#00ff41' }, // Matrix green
    secondary: { main: '#222' },
    background: { default: '#0a0f0b', paper: '#111' },
    mode: 'dark',
    text: { primary: '#00ff41', secondary: '#fff' },
  },
  typography: {
    fontFamily: 'Fira Mono, monospace',
    fontWeightBold: 700,
    fontWeightMedium: 600,
    fontWeightRegular: 500,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#111',
          border: '1.5px solid #00ff41',
          boxShadow: '0 0 16px #00ff4166',
        },
      },
    },
  },
});



import NotesContent from './components/NotesContent';
import WhiteboardContent from './components/WhiteboardContent';
import TextPadContent from './components/TextPadContent';



function App() {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  // Remove openPanel, use individual toggles
  const [showNotes, setShowNotes] = useState(true);
  const [showWhiteboard, setShowWhiteboard] = useState(true);
  const [showTextPad, setShowTextPad] = useState(true);
  const [audioActive, setAudioActive] = useState(false);
  const [showReactions, setShowReactions] = useState(false);
  const [activeReaction, setActiveReaction] = useState(null); // {label, name}
  const [handRaised, setHandRaised] = useState(false);
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const animationRef = useRef(null);

  // Handle camera and mic
  useEffect(() => {
    let stream;
    if (videoOn || micOn) {
      navigator.mediaDevices.getUserMedia({ video: videoOn, audio: micOn })
        .then(s => {
          stream = s;
          if (videoOn && videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          if (micOn && audioRef.current) {
            audioRef.current.srcObject = stream;
          }
        })
        .catch(() => {});
    } else {
      if (videoRef.current) videoRef.current.srcObject = null;
      if (audioRef.current) audioRef.current.srcObject = null;
    }
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [videoOn, micOn]);
  // Emoji reactions to show
  const REACTIONS = [
    { label: '👍', name: 'thumbsUp' },
    { label: '😂', name: 'laugh' },
    { label: '👏', name: 'clap' },
  ];

  // Audio visualization (simple wave)
  useEffect(() => {
    let audioCtx, analyser, dataArray, source;
    if (micOn && audioRef.current) {
      const stream = audioRef.current.srcObject;
      if (stream) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioCtx.createAnalyser();
        source = audioCtx.createMediaStreamSource(stream);
        source.connect(analyser);
        dataArray = new Uint8Array(analyser.frequencyBinCount);
    const [showReactions, setShowReactions] = useState(false);
    const [activeReaction, setActiveReaction] = useState(null); // {label, name}
        const animate = () => {
          analyser.getByteTimeDomainData(dataArray);
          // If sound is detected, set audioActive true
          const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
          setAudioActive(avg < 120 || avg > 136);
          animationRef.current = requestAnimationFrame(animate);
        };
        animate();
      }
    }
    return () => {
      if (audioCtx) audioCtx.close();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [micOn]);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', width: '100vw', bgcolor: 'background.default', position: 'relative', p: 0, m: 0, overflow: 'hidden', display: 'flex', flexDirection: 'row' }}>
        {/* Main Content Area - Video smaller */}
        <Box
          sx={{
            position: 'relative',
            width: { xs: '100vw', sm: 'calc(100vw - 420px)', md: 'calc(100vw - 420px)' },
            height: '100vh',
            minWidth: 0,
            maxWidth: '100vw',
            flex: '1 1 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'width 0.3s, margin 0.3s',
            p: 0,
            m: 0,
            overflow: 'hidden',
            // Shift left if any panel is open
            marginRight: (showNotes || showWhiteboard || showTextPad) ? { xs: 0, sm: '420px', md: '420px' } : 0,
          }}
        >
          {/* Video Area - not full screen */}
          <Box
            sx={theme => {
              const anyPanel = showNotes || showWhiteboard || showTextPad;
              return {
                width: anyPanel ? { xs: '85vw', sm: '60vw', md: '52vw' } : { xs: '99vw', sm: '96vw', md: '90vw' },
                height: anyPanel ? { xs: '32vh', sm: '48vh', md: '56vh' } : { xs: '60vh', sm: '75vh', md: '85vh' },
                margin: anyPanel ? '40px 0 40px 0' : 'auto',
                ml: anyPanel ? { xs: 0, sm: 2, md: 6 } : 'auto',
                mt: 4,
                mb: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: '#111',
                borderRadius: 3,
                boxShadow: 4,
                position: 'relative',
                transition: 'width 0.3s, height 0.3s, margin 0.3s, margin-left 0.3s',
              };
            }}
          >
            <Paper elevation={3} sx={{ width: '100%', height: '100%', bgcolor: videoOn ? '#222' : '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 3, position: 'relative', transition: 'width 0.3s, height 0.3s' }}>
              {/* Title Overlay - over video container */}
              <Typography variant="h6" sx={{ position: 'absolute', top: 18, left: '50%', transform: 'translateX(-50%)', fontWeight: 700, color: '#00ff41', letterSpacing: 1, zIndex: 3, pointerEvents: 'none', textShadow: '0 2px 12px #00ff41, 0 0 6px #000', fontFamily: 'Fira Mono, monospace', border: '2px solid #00ff41', borderRadius: 2, px: 1.5, background: 'rgba(10,15,11,0.85)' }}>Meetly</Typography>
              {videoOn ? (
                <video ref={videoRef} autoPlay muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#222', borderRadius: 3 }} />
              ) : (
                <VideocamOffIcon sx={{ fontSize: 120, color: '#444' }} />
              )}
              {/* Audio visualization */}
              {micOn && (
                <Box sx={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', width: 120, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
                  <Box sx={{ width: audioActive ? 80 : 40, height: 8, bgcolor: audioActive ? 'primary.main' : '#555', borderRadius: 4, transition: 'all 0.2s' }} />
                </Box>
              )}
              {/* Hidden audio element for mic stream */}
              <audio ref={audioRef} autoPlay style={{ display: 'none' }} />
            </Paper>
            {/* Unified Controls & Feature Toggles Bar */}
            <Box sx={{ position: 'absolute', bottom: 44, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', gap: 1.2, zIndex: 3, justifyContent: 'center', alignItems: 'center' }}>
              <Tooltip title={micOn ? 'Turn off microphone' : 'Turn on microphone'}>
                <IconButton
                  onClick={() => setMicOn(v => !v)}
                  color={micOn ? 'primary' : 'default'}
                  sx={{
                    border: '2px solid #00ff41',
                    boxShadow: '0 0 8px #00ff41',
                    borderRadius: '50%',
                    background: micOn ? '#fff' : '#111',
                    '&:hover': { background: micOn ? '#fff' : '#222' },
                    p: 0.5,
                  }}
                  size="large"
                >
                  {micOn ? <MicIcon sx={{ fontSize: 32, color: '#00ff41' }} /> : <MicOffIcon sx={{ fontSize: 32, color: '#00ff41' }} />}
                </IconButton>
              </Tooltip>
              <Tooltip title={videoOn ? 'Turn off camera' : 'Turn on camera'}>
                <IconButton
                  onClick={() => setVideoOn(v => !v)}
                  color={videoOn ? 'primary' : 'default'}
                  sx={{
                    border: '2px solid #00ff41',
                    boxShadow: '0 0 8px #00ff41',
                    borderRadius: '50%',
                    background: videoOn ? '#fff' : '#111',
                    '&:hover': { background: videoOn ? '#fff' : '#222' },
                    p: 0.5,
                  }}
                  size="large"
                >
                  {videoOn ? <VideocamIcon sx={{ fontSize: 32, color: '#00ff41' }} /> : <VideocamOffIcon sx={{ fontSize: 32, color: '#00ff41' }} />}
                </IconButton>
              </Tooltip>
              {/* Raise Hand Button */}
              <Tooltip title={handRaised ? 'Lower Hand' : 'Raise Hand'}>
                <IconButton
                  onClick={() => setHandRaised(v => !v)}
                  sx={{
                    border: '2px solid #00ff41',
                    boxShadow: '0 0 8px #00ff41',
                    borderRadius: '50%',
                    background: handRaised ? '#fff' : '#111',
                    '&:hover': { background: handRaised ? '#fff' : '#222' },
                    p: 0.5,
                    transition: 'background 0.2s',
                  }}
                  size="large"
                >
                  <BackHandIcon sx={{ fontSize: 32, color: '#00ff41' }} />
                </IconButton>
              </Tooltip>
              <Tooltip title={showNotes ? 'Hide Meeting Notes & Summaries' : 'Show Meeting Notes & Summaries'}>
                <IconButton
                  color={showNotes ? 'primary' : 'secondary'}
                  onClick={() => setShowNotes(v => !v)}
                  sx={{
                    border: '2px solid #00ff41',
                    boxShadow: '0 0 8px #00ff41',
                    borderRadius: '50%',
                    background: showNotes ? '#fff' : '#111',
                    '&:hover': { background: showNotes ? '#fff' : '#222' },
                    p: 0.5,
                  }}
                  size="large"
                >
                  <NoteAltIcon sx={{ fontSize: 32, color: '#00ff41' }} />
                </IconButton>
              </Tooltip>
              <Tooltip title={showWhiteboard ? 'Hide Collaborative Whiteboard' : 'Show Collaborative Whiteboard'}>
                <IconButton
                  color={showWhiteboard ? 'primary' : 'secondary'}
                  onClick={() => setShowWhiteboard(v => !v)}
                  sx={{
                    border: '2px solid #00ff41',
                    boxShadow: '0 0 8px #00ff41',
                    borderRadius: '50%',
                    background: showWhiteboard ? '#fff' : '#111',
                    '&:hover': { background: showWhiteboard ? '#fff' : '#222' },
                    p: 0.5,
                  }}
                  size="large"
                >
                  <DrawIcon sx={{ fontSize: 32, color: '#00ff41' }} />
                </IconButton>
              </Tooltip>
              <Tooltip title={showTextPad ? 'Hide Collaborative Text Pad' : 'Show Collaborative Text Pad'}>
                <IconButton
                  color={showTextPad ? 'primary' : 'secondary'}
                  onClick={() => setShowTextPad(v => !v)}
                  sx={{
                    border: '2px solid #00ff41',
                    boxShadow: '0 0 8px #00ff41',
                    borderRadius: '50%',
                    background: showTextPad ? '#fff' : '#111',
                    '&:hover': { background: showTextPad ? '#fff' : '#222' },
                    p: 0.5,
                  }}
                  size="large"
                >
                  <EditNoteIcon sx={{ fontSize: 32, color: '#00ff41' }} />
                </IconButton>
              </Tooltip>
              {/* Reaction Button - last in bar, styled identically */}
              <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Tooltip title="Send a reaction">
                  <IconButton
                    onClick={() => setShowReactions(v => !v)}
                    sx={{
                      border: '2px solid #00ff41',
                      boxShadow: '0 0 8px #00ff41',
                      borderRadius: '50%',
                      background: showReactions ? '#fff' : '#111',
                      '&:hover': { background: showReactions ? '#fff' : '#222' },
                      p: 0.5,
                      transition: 'background 0.2s',
                    }}
                    size="large"
                  >
                    <EmojiEmotionsIcon sx={{ fontSize: 32, color: '#00ff41' }} />
                  </IconButton>
                </Tooltip>
                {/* Emoji picker popover */}
                {showReactions && (
                  <Box sx={{
                    position: 'absolute',
                    bottom: 56,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    bgcolor: '#111',
                    border: '2px solid #00ff41',
                    borderRadius: 2,
                    boxShadow: '0 0 8px #00ff41',
                    px: 2,
                    py: 1,
                    display: 'flex',
                    gap: 2,
                    zIndex: 10,
                  }}>
                    {REACTIONS.map(r => (
                      <Box
                        key={r.name}
                        sx={{ cursor: 'pointer', fontSize: 32, transition: 'transform 0.1s', '&:active': { transform: 'scale(1.2)' } }}
                        onClick={() => {
                          setActiveReaction(r);
                          setShowReactions(false);
                          setTimeout(() => setActiveReaction(null), 1800);
                        }}
                      >
                        {r.label}
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
        {/* Permanently Docked Right Feature Panels - All Together */}
        {(showNotes || showWhiteboard || showTextPad) && (
          <Box
            sx={{
              width: { xs: '100vw', sm: 400, md: 420 },
              bgcolor: 'background.paper',
              p: 2,
              boxShadow: '0 0 16px #00ff41',
              zIndex: 2,
              minHeight: '100vh',
              height: '100vh',
              position: 'fixed',
              top: 0,
              right: 0,
              overflow: 'auto',
              borderLeft: '3px solid #00ff41',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            {showNotes && (
              <>
                <Box sx={{ mb: 2 }}><NotesContent /></Box>
                {(showWhiteboard || showTextPad) && <Box sx={{ borderBottom: '2px solid #00ff41', mb: 2, mx: -2 }} />}
              </>
            )}
            {showWhiteboard && (
              <>
                <Box sx={{ mb: 2 }}><WhiteboardContent /></Box>
                {showTextPad && <Box sx={{ borderBottom: '2px solid #00ff41', mb: 2, mx: -2 }} />}
              </>
            )}
            {showTextPad && <Box><TextPadContent /></Box>}
          </Box>
        )}
      </Box>
      {/* Floating emoji animation over video - smoother fly out of the screen */}
      {activeReaction && (
        <Box
          sx={{
            position: 'absolute',
            left: '50%',
            bottom: 120,
            transform: 'translateX(-50%)',
            fontSize: 64,
            zIndex: 10,
            pointerEvents: 'none',
            animation: 'flyOutSmooth 2.2s cubic-bezier(0.22, 1, 0.36, 1)',
            '@keyframes flyOutSmooth': {
              '0%': { opacity: 0, transform: 'translateX(-50%) translateY(40px) scale(0.7)' },
              '8%': { opacity: 1, transform: 'translateX(-50%) translateY(0) scale(1.1)' },
              '30%': { opacity: 1, transform: 'translateX(-50%) translateY(-80px) scale(1)' },
              '60%': { opacity: 0.95, transform: 'translateX(-50%) translateY(-220px) scale(1.08) rotate(-8deg)' },
              '85%': { opacity: 0.7, transform: 'translateX(-50%) translateY(-340px) scale(0.95) rotate(10deg)' },
              '100%': { opacity: 0, transform: 'translateX(-50%) translateY(-480px) scale(0.7) rotate(18deg)' },
            },
          }}
        >
          {activeReaction.label}
        </Box>
      )}
    </ThemeProvider>
  );
}

export default App;
