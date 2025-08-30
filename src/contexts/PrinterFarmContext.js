import React, { createContext, useContext, useState } from 'react';

const PrinterFarmContext = createContext();

export const usePrinterFarm = () => {
  const context = useContext(PrinterFarmContext);
  if (!context) {
    throw new Error('usePrinterFarm must be used within a PrinterFarmProvider');
  }
  return context;
};

export const PrinterFarmProvider = ({ children }) => {
  const [printers, setPrinters] = useState([
    {
      id: 1,
      name: 'Алфа принтер',
      status: 'printing',
      progress: 65,
      temperature: { nozzle: 215, bed: 60 },
      currentJob: 'Ааһыы_машына.gcode',
      timeRemaining: '2ч 15м',
      material: 'PLA'
    },
    {
      id: 2,
      name: 'Бэтэ принтер',
      status: 'idle',
      progress: 0,
      temperature: { nozzle: 25, bed: 25 },
      currentJob: null,
      timeRemaining: null,
      material: null
    },
    {
      id: 3,
      name: 'Гамма принтер',
      status: 'paused',
      progress: 30,
      temperature: { nozzle: 190, bed: 55 },
      currentJob: 'Ваза_модель.gcode',
      timeRemaining: '1ч 45м',
      material: 'PETG'
    },
    {
      id: 4,
      name: 'Дельта принтер',
      status: 'error',
      progress: 0,
      temperature: { nozzle: 25, bed: 25 },
      currentJob: null,
      timeRemaining: null,
      material: null,
      error: 'Сопло хапталлыбыт'
    }
  ]);

  const [selectedPrinter, setSelectedPrinter] = useState(null);

  const updatePrinterStatus = (printerId, newData) => {
    setPrinters(prev => prev.map(printer =>
      printer.id === printerId ? { ...printer, ...newData } : printer
    ));
  };

  const value = {
    printers,
    selectedPrinter,
    setSelectedPrinter,
    updatePrinterStatus
  };

  return (
    <PrinterFarmContext.Provider value={value}>
      {children}
    </PrinterFarmContext.Provider>
  );
};