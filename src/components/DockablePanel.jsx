import { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import React from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export default function DockablePanel({ title, children, onClose, defaultWidth = 400, defaultHeight = 500 }) {
  const panelRef = useRef(null);
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [pos, setPos] = useState({ x: 100, y: 100 });
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Drag handlers
  const onMouseDown = (e) => {
    setDragging(true);
    setOffset({ x: e.clientX - pos.x, y: e.clientY - pos.y });
    document.body.style.userSelect = 'none';
  };
  const onMouseMove = (e) => {
    if (dragging) {
      setPos({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    } else if (resizing) {
      setSize({ width: Math.max(300, e.clientX - pos.x), height: Math.max(200, e.clientY - pos.y) });
    }
  };
  const onMouseUp = () => {
    setDragging(false);
    setResizing(false);
    document.body.style.userSelect = '';
  };

  // Resize handlers
  const onResizeDown = (e) => {
    setResizing(true);
    e.stopPropagation();
    document.body.style.userSelect = 'none';
  };

  // Attach listeners
  React.useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  });

  return (
    <Paper ref={panelRef} elevation={6} sx={{
      position: 'fixed',
      left: pos.x,
      top: pos.y,
      width: size.width,
      height: size.height,
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      boxShadow: 8,
      borderRadius: 2,
      overflow: 'hidden',
      bgcolor: 'background.paper',
      minWidth: 300,
      minHeight: 200,
      userSelect: dragging || resizing ? 'none' : 'auto',
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: 'primary.main', color: '#fff', p: 1, cursor: 'move' }} onMouseDown={onMouseDown}>
        <Box sx={{ flex: 1, fontWeight: 600 }}>{title}</Box>
        <IconButton size="small" onClick={onClose} sx={{ color: '#fff' }}><CloseIcon /></IconButton>
      </Box>
      <Box sx={{ flex: 1, p: 2, overflow: 'auto', bgcolor: 'background.paper' }}>{children}</Box>
      <Box sx={{ width: 16, height: 16, position: 'absolute', right: 0, bottom: 0, cursor: 'nwse-resize', zIndex: 2 }} onMouseDown={onResizeDown} />
    </Paper>
  );
}
