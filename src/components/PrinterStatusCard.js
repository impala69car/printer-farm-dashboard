import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Chip,
  IconButton,
  CardActions,
  Button
} from '@mui/material';
import {
  PlayArrow,
  Pause,
  Stop,
  Warning,
  CheckCircle,
  PauseCircle
} from '@mui/icons-material';

const statusConfig = {
  printing: { color: 'success', icon: <PlayArrow />, label: 'Басыйар' },
  idle: { color: 'default', icon: <CheckCircle />, label: 'Сүрэхтээх' },
  paused: { color: 'warning', icon: <PauseCircle />, label: 'Тохтотуллубута' },
  error: { color: 'error', icon: <Warning />, label: 'Алҕас' }
};

const PrinterStatusCard = ({ printer }) => {
  const config = statusConfig[printer.status];

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
          <Typography variant="h6" component="h3">
            {printer.name}
          </Typography>
          <Chip
            icon={config.icon}
            label={config.label}
            color={config.color}
            size="small"
          />
        </Box>

        {printer.currentJob && (
          <>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Бадырай: {printer.currentJob}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Түһэрэн иһэр:</Typography>
              <Typography variant="body2">{printer.progress}%</Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={printer.progress}
              sx={{ mb: 2, height: 8 }}
            />
          </>
        )}

        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" gutterBottom>
            Температура:
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Chip
              label={`Сопло: ${printer.temperature.nozzle}°C`}
              size="small"
              variant="outlined"
            />
            <Chip
              label={`Стол: ${printer.temperature.bed}°C`}
              size="small"
              variant="outlined"
            />
          </Box>
        </Box>

        {printer.material && (
          <Chip
            label={`Материал: ${printer.material}`}
            size="small"
            sx={{ mb: 2 }}
          />
        )}

        {printer.timeRemaining && (
          <Typography variant="body2" color="text.secondary">
            Хаалар время: {printer.timeRemaining}
          </Typography>
        )}

        {printer.error && (
          <Typography variant="body2" color="error">
            Алҕас: {printer.error}
          </Typography>
        )}
      </CardContent>

      <CardActions>
        {printer.status === 'printing' && (
          <>
            <IconButton size="small" color="warning" title="Тохтот">
              <Pause />
            </IconButton>
            <IconButton size="small" color="error" title="Суох гын">
              <Stop />
            </IconButton>
          </>
        )}
        {printer.status === 'paused' && (
          <IconButton size="small" color="success" title="Салҕаа">
            <PlayArrow />
          </IconButton>
        )}
        {printer.status === 'idle' && (
          <Button size="small" startIcon={<PlayArrow />}>
            Бадырайы саҕалаа
          </Button>
        )}
        {printer.status === 'error' && (
          <Button size="small" color="error">
            Алҕаһы көтүт
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default PrinterStatusCard;