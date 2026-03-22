import { Responder, VitalSigns, GasExposure, DeviceStatus, Alert } from '../types';

export const defaultThresholds = {
  heartRate: { min: 50, max: 120 },
  bloodPressure: { systolic: 140, diastolic: 90 },
  respiratoryRate: { min: 10, max: 25 },
  spO2: { min: 90 },
  bodyTemperature: { min: 35, max: 38 },
  co: { warning: 35, danger: 200 },
  co2: { warning: 5000, danger: 10000 },
  o2: { min: 19.5, max: 23.5 },
  h2s: { warning: 10, danger: 50 },
  fatigueLevel: { warning: 60, danger: 80 },
};

export function generateInitialResponders(): Responder[] {
  const names = [
    { name: 'Sarah Chen', role: 'Fire Captain' },
    { name: 'Michael Rodriguez', role: 'Paramedic' },
    { name: 'James Wilson', role: 'Firefighter' },
    { name: 'Emily Taylor', role: 'Hazmat Specialist' },
    { name: 'David Martinez', role: 'Rescue Technician' },
  ];

  return names.map((person, index) => ({
    id: `R${1000 + index}`,
    name: person.name,
    role: person.role,
    vitals: generateNormalVitals(),
    gasExposure: generateSafeGasLevels(),
    device: generateDeviceStatus(),
    deploymentTime: new Date(Date.now() - Math.random() * 3600000),
    vitalHistory: [],
    gasHistory: [],
  }));
}

function generateNormalVitals(): VitalSigns {
  return {
    heartRate: 70 + Math.random() * 20,
    bloodPressureSystolic: 115 + Math.random() * 10,
    bloodPressureDiastolic: 75 + Math.random() * 10,
    respiratoryRate: 14 + Math.random() * 4,
    spO2: 97 + Math.random() * 2,
    bodyTemperature: 36.5 + Math.random() * 0.8,
    fatigueLevel: 15 + Math.random() * 20,
  };
}

function generateSafeGasLevels(): GasExposure {
  return {
    co: Math.random() * 10,
    co2: 400 + Math.random() * 200,
    o2: 20.5 + Math.random() * 0.5,
    h2s: Math.random() * 2,
    voc: Math.random() * 50,
    ambientTemp: 20 + Math.random() * 10,
    humidity: 40 + Math.random() * 20,
  };
}

function generateDeviceStatus(): DeviceStatus {
  return {
    batteryLevel: 80 + Math.random() * 20,
    signalStrength: 70 + Math.random() * 30,
    lastSync: new Date(),
    gpsLat: 40.7128 + (Math.random() - 0.5) * 0.1,
    gpsLon: -74.0060 + (Math.random() - 0.5) * 0.1,
    mode: 'Active',
  };
}

export function updateResponderData(
  responder: Responder,
  emergencyScenario: string | null
): Responder {
  const timeSinceDeployment = Date.now() - responder.deploymentTime.getTime();
  const hoursDeployed = timeSinceDeployment / 3600000;

  let vitals = { ...responder.vitals };
  let gasExposure = { ...responder.gasExposure };
  let device = { ...responder.device };

  if (emergencyScenario === responder.id) {
    vitals = applyEmergencyScenario(vitals);
    gasExposure = applyGasEmergency(gasExposure);
  } else {
    vitals = updateVitalsNaturally(vitals, hoursDeployed);
    gasExposure = updateGasLevelsNaturally(gasExposure);
  }

  device = updateDeviceStatus(device, hoursDeployed);

  const vitalHistory = [
    ...responder.vitalHistory,
    { timestamp: new Date(), vitals },
  ].slice(-60);

  const gasHistory = [
    ...responder.gasHistory,
    { timestamp: new Date(), gas: gasExposure },
  ].slice(-60);

  return {
    ...responder,
    vitals,
    gasExposure,
    device,
    vitalHistory,
    gasHistory,
  };
}

function updateVitalsNaturally(vitals: VitalSigns, hoursDeployed: number): VitalSigns {
  const fatigueIncrease = hoursDeployed * 5;

  return {
    heartRate: Math.max(50, Math.min(140, vitals.heartRate + (Math.random() - 0.5) * 3)),
    bloodPressureSystolic: Math.max(90, Math.min(160, vitals.bloodPressureSystolic + (Math.random() - 0.5) * 2)),
    bloodPressureDiastolic: Math.max(60, Math.min(100, vitals.bloodPressureDiastolic + (Math.random() - 0.5) * 2)),
    respiratoryRate: Math.max(8, Math.min(30, vitals.respiratoryRate + (Math.random() - 0.5) * 1)),
    spO2: Math.max(88, Math.min(100, vitals.spO2 + (Math.random() - 0.5) * 0.5)),
    bodyTemperature: Math.max(34, Math.min(39, vitals.bodyTemperature + (Math.random() - 0.5) * 0.1)),
    fatigueLevel: Math.min(100, vitals.fatigueLevel + fatigueIncrease * 0.01 + (Math.random() - 0.3) * 0.5),
  };
}

function updateGasLevelsNaturally(gas: GasExposure): GasExposure {
  return {
    co: Math.max(0, gas.co + (Math.random() - 0.5) * 2),
    co2: Math.max(400, gas.co2 + (Math.random() - 0.5) * 100),
    o2: Math.max(19, Math.min(21, gas.o2 + (Math.random() - 0.5) * 0.1)),
    h2s: Math.max(0, gas.h2s + (Math.random() - 0.5) * 0.5),
    voc: Math.max(0, gas.voc + (Math.random() - 0.5) * 10),
    ambientTemp: Math.max(15, Math.min(45, gas.ambientTemp + (Math.random() - 0.5) * 1)),
    humidity: Math.max(20, Math.min(80, gas.humidity + (Math.random() - 0.5) * 2)),
  };
}

function applyEmergencyScenario(vitals: VitalSigns): VitalSigns {
  return {
    heartRate: Math.min(180, vitals.heartRate + 20),
    bloodPressureSystolic: Math.min(180, vitals.bloodPressureSystolic + 15),
    bloodPressureDiastolic: Math.min(120, vitals.bloodPressureDiastolic + 10),
    respiratoryRate: Math.min(35, vitals.respiratoryRate + 8),
    spO2: Math.max(85, vitals.spO2 - 5),
    bodyTemperature: vitals.bodyTemperature + 0.5,
    fatigueLevel: Math.min(100, vitals.fatigueLevel + 10),
  };
}

function applyGasEmergency(gas: GasExposure): GasExposure {
  return {
    co: Math.min(250, gas.co + 50),
    co2: Math.min(15000, gas.co2 + 2000),
    o2: Math.max(18, gas.o2 - 1),
    h2s: Math.min(100, gas.h2s + 15),
    voc: Math.min(500, gas.voc + 100),
    ambientTemp: gas.ambientTemp + 5,
    humidity: gas.humidity,
  };
}

function updateDeviceStatus(device: DeviceStatus, hoursDeployed: number): DeviceStatus {
  const batteryDrain = hoursDeployed * 2;

  return {
    batteryLevel: Math.max(5, device.batteryLevel - batteryDrain * 0.01),
    signalStrength: Math.max(20, Math.min(100, device.signalStrength + (Math.random() - 0.5) * 10)),
    lastSync: new Date(),
    gpsLat: device.gpsLat + (Math.random() - 0.5) * 0.001,
    gpsLon: device.gpsLon + (Math.random() - 0.5) * 0.001,
    mode: device.batteryLevel < 20 ? 'Charging' : 'Active',
  };
}

export function checkForAlerts(
  responder: Responder,
  thresholds: typeof defaultThresholds
): Alert[] {
  const alerts: Alert[] = [];
  const { vitals, gasExposure, device } = responder;

  if (vitals.heartRate > thresholds.heartRate.max) {
    alerts.push(createAlert(responder, 'Critical', 'Vital Signs', `Heart rate elevated: ${vitals.heartRate.toFixed(0)} BPM`));
  } else if (vitals.heartRate < thresholds.heartRate.min) {
    alerts.push(createAlert(responder, 'Critical', 'Vital Signs', `Heart rate low: ${vitals.heartRate.toFixed(0)} BPM`));
  }

  if (vitals.bloodPressureSystolic > thresholds.bloodPressure.systolic) {
    alerts.push(createAlert(responder, 'Warning', 'Vital Signs', `Blood pressure elevated: ${vitals.bloodPressureSystolic.toFixed(0)}/${vitals.bloodPressureDiastolic.toFixed(0)}`));
  }

  if (vitals.spO2 < thresholds.spO2.min) {
    alerts.push(createAlert(responder, 'Critical', 'Vital Signs', `Low oxygen saturation: ${vitals.spO2.toFixed(1)}%`));
  }

  if (vitals.bodyTemperature > thresholds.bodyTemperature.max) {
    alerts.push(createAlert(responder, 'Warning', 'Vital Signs', `Elevated body temperature: ${vitals.bodyTemperature.toFixed(1)}°C`));
  }

  if (gasExposure.co > thresholds.co.danger) {
    alerts.push(createAlert(responder, 'Critical', 'Gas Exposure', `Dangerous CO levels: ${gasExposure.co.toFixed(0)} PPM`));
  } else if (gasExposure.co > thresholds.co.warning) {
    alerts.push(createAlert(responder, 'Warning', 'Gas Exposure', `Elevated CO levels: ${gasExposure.co.toFixed(0)} PPM`));
  }

  if (gasExposure.o2 < thresholds.o2.min || gasExposure.o2 > thresholds.o2.max) {
    alerts.push(createAlert(responder, 'Critical', 'Gas Exposure', `Unsafe oxygen levels: ${gasExposure.o2.toFixed(1)}%`));
  }

  if (vitals.fatigueLevel > thresholds.fatigueLevel.danger) {
    alerts.push(createAlert(responder, 'Critical', 'Fatigue', `Critical fatigue level: ${vitals.fatigueLevel.toFixed(0)}%`));
  } else if (vitals.fatigueLevel > thresholds.fatigueLevel.warning) {
    alerts.push(createAlert(responder, 'Warning', 'Fatigue', `High fatigue level: ${vitals.fatigueLevel.toFixed(0)}%`));
  }

  if (device.batteryLevel < 15) {
    alerts.push(createAlert(responder, 'Warning', 'Device', `Low battery: ${device.batteryLevel.toFixed(0)}%`));
  }

  return alerts;
}

function createAlert(
  responder: Responder,
  type: 'Critical' | 'Warning' | 'Info',
  category: string,
  message: string
): Alert {
  return {
    id: `${Date.now()}-${Math.random()}`,
    responderId: responder.id,
    responderName: responder.name,
    type,
    category,
    message,
    timestamp: new Date(),
    acknowledged: false,
  };
}
