import React from 'react';
import { AppBar, Toolbar, Typography, Box, TextField, Button } from '@mui/material';

function Taskbar({ searchText, setSearchText }) {
  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Dashboard V2
          </Typography>
          <Typography color="text.secondary" variant="caption">
            Home &gt; Dashboard V2
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <TextField
            placeholder="Search anything..."
            size="small"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            sx={{ minWidth: 200, background: 'white' }}
          />
          <Button variant="contained" disableElevation>Add Widget</Button>
          <Button variant="outlined" disableElevation>Last 2 days</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Taskbar;
