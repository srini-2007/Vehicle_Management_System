export function getRandomStats() {
  return {
    tyrePressureFL: 32 + Math.random() * 3,
    tyrePressureFR: 32 + Math.random() * 3,
    tyrePressureRL: 32 + Math.random() * 3,
    tyrePressureRR: 32 + Math.random() * 3,
    fuelLevel: 40 + Math.random() * 50,
    mileageKm: 12000 + Math.random() * 5000,
    cabinTemperature: 20 + Math.random() * 8,
    seatCondition: ['Good', 'Comfort', 'Firm'][Math.floor(Math.random() * 3)],
    cleanliness: ['Clean', 'Moderate', 'Needs Wash'][Math.floor(Math.random() * 3)],
    serviceDueKm: 15000,
    serviceDueDate: '2026-06-30'
  };
}
