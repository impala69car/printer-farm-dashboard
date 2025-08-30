import React from 'react';
import { Grid, Typography } from '@mui/material';
import PrinterStatusCard from './PrinterStatusCard';

const PrinterStatusGrid = ({ printers }) => {
  return (
    <div>
      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        Принтер Статуһа
      </Typography>
      <Grid container spacing={3}>
        {printers.map((printer) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={printer.id}>
            <PrinterStatusCard printer={printer} />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default PrinterStatusGrid;