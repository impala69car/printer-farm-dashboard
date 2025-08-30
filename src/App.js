import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Container, Box } from '@mui/material';
import Navbar from './components/Navbar';
import PrinterDashboard from './components/PrinterDashboard';
import PrinterStatusGrid from './components/PrinterStatusGrid';
import { PrinterFarmProvider } from './contexts/PrinterFarmContext';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00aaff',
    },
    secondary: {
      main: '#ff6b35',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
  typography: {
    h4: {
      fontWeight: 600,
    },
  },
});

// Mock данные для демонстрации
const mockPrinters = [
  {
    id: 1,
    name: 'Printer Alpha',
    status: 'printing',
    progress: 65,
    temperature: { nozzle: 215, bed: 60 },
    currentJob: 'RC_Car.gcode',
    timeRemaining: '2h 15m',
    material: 'PLA'
  },
  {
    id: 2,
    name: 'Printer Beta',
    status: 'idle',
    progress: 0,
    temperature: { nozzle: 25, bed: 25 },
    currentJob: null,
    timeRemaining: null,
    material: null
  },
  {
    id: 3,
    name: 'Printer Gamma',
    status: 'paused',
    progress: 30,
    temperature: { nozzle: 190, bed: 55 },
    currentJob: 'Vase_Model.gcode',
    timeRemaining: '1h 45m',
    material: 'PETG'
  },
  {
    id: 4,
    name: 'Printer Delta',
    status: 'error',
    progress: 0,
    temperature: { nozzle: 25, bed: 25 },
    currentJob: null,
    timeRemaining: null,
    material: null,
    error: 'Nozzle jammed'
  }
];

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <PrinterFarmProvider>
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          {/* Передаем printers в Navbar */}
          <Navbar/>
          <Container maxWidth="xl" sx={{ py: 3 }}>
            <PrinterDashboard />
            <PrinterStatusGrid printers={mockPrinters} />
          </Container>
        </Box>
      </PrinterFarmProvider>
    </ThemeProvider>
  );
}

export default App;