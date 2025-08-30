import React from 'react';
import { 
  Paper, 
  Grid, 
  Typography, 
  Box,
  LinearProgress 
} from '@mui/material';
import { 
  Speed as SpeedIcon,
  Schedule as ScheduleIcon,
  LocalFireDepartment as TempIcon 
} from '@mui/icons-material';

const PrinterDashboard = () => {
  const overallStats = {
    totalJobs: 47,
    successRate: 92,
    totalPrintTime: '156ч',
    filamentUsed: '3.2кг'
  };

  return (
    <Paper sx={{ p: 3, mb: 3, bgcolor: 'background.paper' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Ферма Общай Статистиката
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'primary.dark' }}>
            <SpeedIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h6">{overallStats.totalJobs}</Typography>
            <Typography variant="body2">Бары бадырайдар</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'success.dark' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
              <LinearProgress 
                variant="determinate" 
                value={overallStats.successRate} 
                sx={{ width: 60, mr: 1, height: 8 }}
              />
              <Typography>{overallStats.successRate}%</Typography>
            </Box>
            <Typography variant="body2">Ситиһии Процена</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'secondary.dark' }}>
            <ScheduleIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h6">{overallStats.totalPrintTime}</Typography>
            <Typography variant="body2">Басарга Время</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'info.dark' }}>
            <TempIcon sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h6">{overallStats.filamentUsed}</Typography>
            <Typography variant="body2">Туруоруу Сап</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default PrinterDashboard;