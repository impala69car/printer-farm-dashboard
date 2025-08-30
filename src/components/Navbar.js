import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Badge, 
  Box,
  Chip 
} from '@mui/material';
import { Print, Warning, CheckCircle } from '@mui/icons-material';
import { usePrinterFarm } from '../contexts/PrinterFarmContext';

const Navbar = () => {
  const { printers } = usePrinterFarm();

  const calculateStats = () => {
    return {
      total: printers.length,
      printing: printers.filter(p => p.status === 'printing').length,
      idle: printers.filter(p => p.status === 'idle').length,
      error: printers.filter(p => p.status === 'error').length,
      paused: printers.filter(p => p.status === 'paused').length
    };
  };

  const stats = calculateStats();

  return (
    <AppBar position="static" elevation={2}>
      <Toolbar>
        <Print sx={{ mr: 2, fontSize: 30 }} />
        
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          3D Принтер Фермата Киинэ
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {stats.printing > 0 && (
            <Chip 
              icon={<CheckCircle />} 
              label={`${stats.printing} Басыйар`} 
              color="success" 
              variant="outlined"
            />
          )}
          {stats.error > 0 && (
            <Chip 
              icon={<Warning />} 
              label={`${stats.error} Алҕас`} 
              color="error" 
              variant="outlined"
            />
          )}
          <Badge 
            badgeContent={stats.total} 
            color="primary"
            sx={{ mr: 1 }}
          >
            <Typography variant="body2">Бары принтердар</Typography>
          </Badge>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;