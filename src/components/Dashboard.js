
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
// Компонент Dashboard
const Dashboard = () => {
  const overallStats = {
    totalJobs: 47,
    successRate: 92,
    totalPrintTime: '156h',
    filamentUsed: '3.2kg',
    activePrinters: 2
  };

  const StatCard = ({ icon, value, label, color = 'primary' }) => (
    <Paper sx={{ p: 3, textAlign: 'center', bgcolor: `${color}.dark` }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
        {icon}
      </Box>
      <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
        {value}
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.9 }}>
        {label}
      </Typography>
    </Paper>
  );

  return (
    <Paper sx={{ p: 3, mb: 3, bgcolor: 'background.paper', borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3, color: 'primary.main' }}>
        Farm Overview
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            icon={<Speed sx={{ fontSize: 40 }} />}
            value={overallStats.totalJobs}
            label="Total Jobs Completed"
            color="primary"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            icon={<CheckCircle sx={{ fontSize: 40 }} />}
            value={`${overallStats.successRate}%`}
            label="Success Rate"
            color="success"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            icon={<Schedule sx={{ fontSize: 40 }} />}
            value={overallStats.totalPrintTime}
            label="Total Print Time"
            color="info"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            icon={<LocalFireDepartment sx={{ fontSize: 40 }} />}
            value={overallStats.filamentUsed}
            label="Filament Used"
            color="warning"
          />
        </Grid>
      </Grid>
    </Paper>
  );
};
