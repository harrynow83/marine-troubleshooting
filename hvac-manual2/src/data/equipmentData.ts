export interface Equipment {
  id: string;
  name: string;
  brand: string;
  type: string;
  category: string;
  subcategory: string;
  checklist: DiagnosticStep[];
}

export interface DiagnosticStep {
  id: string;
  question: string;
  yesBranch?: string; // ID of next step if YES
  noBranch?: string; // ID of next step if NO
  isFinal?: boolean;
  outcome?: 'ok' | 'escalate';
}

export interface DiagnosticRecord {
  id: string;
  equipmentId: string;
  equipmentName: string;
  technician: string;
  date: string;
  steps: Record<string, {
    answer: 'yes' | 'no';
    notes?: string;
  }>;
  finalNotes?: string;
  outcome: 'ok' | 'escalate';
}

export const CATEGORIES = [
  { id: 'electrical', name: 'Electrical', icon: 'Zap' },
  { id: 'generators', name: 'Generators', icon: 'Engine' },
  { id: 'hvac', name: 'HVAC', icon: 'Fan' },
  { id: 'battery', name: 'Battery Banks', icon: 'Battery' },
  { id: 'hydraulic', name: 'Hydraulic/Stabilizers', icon: 'Anchor' },
  { id: 'inverters', name: 'Inverters/Chargers', icon: 'Plug' },
] as const;

export const INITIAL_EQUIPMENT: Equipment[] = [
  // Electrical
  {
    id: '1',
    name: 'MultiPlus-II 48/3000/35-32',
    brand: 'Victron',
    type: 'Inverter/Charger',
    category: 'electrical',
    subcategory: 'Inverters',
    checklist: [
      { id: 's1', question: 'Is the unit powering on?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Are all indicator lights normal?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check AC input - is power available?', yesBranch: 's6', noBranch: 's7', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is battery voltage within range?', yesBranch: 's8', noBranch: 's9' },
      { id: 's5', question: 'Check for error codes on display', yesBranch: 's10', noBranch: 's11' },
      { id: 's6', question: 'Check input breaker - is it tripped?', yesBranch: 's12', noBranch: 's13' },
      { id: 's7', question: 'Contact shore power provider', isFinal: true, outcome: 'escalate' },
      { id: 's8', question: 'System OK - continue monitoring', isFinal: true, outcome: 'ok' },
      { id: 's9', question: 'Check battery connections and charge level', yesBranch: 's14', noBranch: 's15' },
      { id: 's10', question: 'Refer to manual for error code resolution', isFinal: true, outcome: 'escalate' },
      { id: 's11', question: 'Check internal fuses', isFinal: true, outcome: 'escalate' },
      { id: 's12', question: 'Reset breaker and retest', isFinal: true, outcome: 'ok' },
      { id: 's13', question: 'Check AC input wiring', isFinal: true, outcome: 'escalate' },
      { id: 's14', question: 'System OK after battery check', isFinal: true, outcome: 'ok' },
      { id: 's15', question: 'Battery issue - recharge or replace', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '2',
    name: 'Mass Combi 24/2000/50',
    brand: 'Mastervolt',
    type: 'Inverter/Charger',
    category: 'electrical',
    subcategory: 'Inverters',
    checklist: [
      { id: 's1', question: 'Is display showing any information?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is charging mode active?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check DC power supply', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is charging current normal?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check charger settings', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check battery condition and connections', isFinal: true, outcome: 'escalate' },
    ],
  },
  // Generators
  {
    id: '3',
    name: 'MDKBR 7.5kW',
    brand: 'Onan',
    type: 'Diesel Generator',
    category: 'generators',
    subcategory: 'Diesel',
    checklist: [
      { id: 's1', question: 'Does engine crank?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Does engine start?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check starter motor and battery', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is output voltage stable?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check fuel supply and filters', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK - monitor load', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check voltage regulator', isFinal: true, outcome: 'escalate' },
    ],
  },
  // HVAC
  {
    id: '4',
    name: 'BlueCool Classic 50',
    brand: 'Webasto',
    type: 'Marine AC',
    category: 'hvac',
    subcategory: 'Air Conditioning',
    checklist: [
      { id: 's1', question: 'Is compressor running?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is cold air blowing?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check power supply and circuit breaker', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is temperature reaching set point?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check refrigerant level', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check seawater pump flow', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '5',
    name: 'Dometic Cruise Air',
    brand: 'Dometic',
    type: 'Marine AC',
    category: 'hvac',
    subcategory: 'Air Conditioning',
    checklist: [
      { id: 's1', question: 'Is thermostat calling for cooling?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is compressor engaging?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check thermostat settings and batteries', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is air flow normal?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check compressor relay and capacitor', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Clean air filters and check blower', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '6',
    name: 'Frigomar D24',
    brand: 'Frigomar',
    type: 'Marine AC',
    category: 'hvac',
    subcategory: 'Air Conditioning',
    checklist: [
      { id: 's1', question: 'Is control panel responsive?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Are all zones operating?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check control panel power supply', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is temperature differential normal?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check zone valve actuators', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check refrigerant charge', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '7',
    name: 'Condaria Compact',
    brand: 'Condaria',
    type: 'Marine AC',
    category: 'hvac',
    subcategory: 'Air Conditioning',
    checklist: [
      { id: 's1', question: 'Is unit receiving power?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is seawater pump running?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check main breaker and fuses', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is compressor operating?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check pump motor and impeller', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check high pressure switch', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '8',
    name: 'Bitifrigo Ice Maker',
    brand: 'Bitifrigo',
    type: 'Refrigeration',
    category: 'hvac',
    subcategory: 'Refrigeration',
    checklist: [
      { id: 's1', question: 'Is ice being produced?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is ice quality acceptable?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check water supply and valve', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's5', question: 'Clean ice maker and check water filter', isFinal: true, outcome: 'escalate' },
    ],
  },
  // Battery Banks
  {
    id: '9',
    name: 'Lithium Battery Bank 24V',
    brand: 'Victron',
    type: 'Lithium Battery',
    category: 'battery',
    subcategory: 'Lithium',
    checklist: [
      { id: 's1', question: 'Is battery voltage within range?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is BMS communicating?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check charging system and load', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Are all cells balanced?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check BMS wiring and connections', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Perform balancing procedure', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '10',
    name: 'AGM Battery Bank 12V',
    brand: 'Mastervolt',
    type: 'AGM Battery',
    category: 'battery',
    subcategory: 'AGM',
    checklist: [
      { id: 's1', question: 'Is specific gravity normal?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is charging voltage correct?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check battery age and condition', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's5', question: 'Check charger settings and alternator', isFinal: true, outcome: 'escalate' },
    ],
  },
  // Hydraulic/Stabilizers
  {
    id: '11',
    name: 'Gyro Stabilizer',
    brand: 'Seakeeper',
    type: 'Gyro Stabilizer',
    category: 'hydraulic',
    subcategory: 'Gyro',
    checklist: [
      { id: 's1', question: 'Is gyro spinning at speed?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is stabilization active?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check hydraulic pump and motor', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is vessel roll reduced?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check control panel settings', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check gyro calibration', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '12',
    name: 'Hydraulic Stabilizer Fins',
    brand: 'Opacmare',
    type: 'Fin Stabilizer',
    category: 'hydraulic',
    subcategory: 'Fins',
    checklist: [
      { id: 's1', question: 'Are fins moving freely?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is hydraulic pressure normal?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check for mechanical obstruction', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'Is auto mode working?', yesBranch: 's6', noBranch: 's7' },
      { id: 's5', question: 'Check hydraulic pump and fluid level', isFinal: true, outcome: 'escalate' },
      { id: 's6', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's7', question: 'Check control sensors', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '13',
    name: 'Bow Thruster',
    brand: 'Quick',
    type: 'Thruster',
    category: 'hydraulic',
    subcategory: 'Thrusters',
    checklist: [
      { id: 's1', question: 'Does thruster respond to control?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is thrust output normal?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check control wiring and solenoids', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's5', question: 'Check motor and hydraulic system', isFinal: true, outcome: 'escalate' },
    ],
  },
  // Inverters/Chargers
  {
    id: '14',
    name: 'Chargers 24V',
    brand: 'Besenzoni',
    type: 'Battery Charger',
    category: 'inverters',
    subcategory: 'Chargers',
    checklist: [
      { id: 's1', question: 'Is charger outputting current?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is charging voltage correct?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check AC input and breaker', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's5', question: 'Check charging profile settings', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '15',
    name: 'Inverter 3000W',
    brand: 'Victron',
    type: 'Inverter',
    category: 'inverters',
    subcategory: 'Inverters',
    checklist: [
      { id: 's1', question: 'Is inverter producing AC output?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is output voltage stable?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Check DC input and battery voltage', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's5', question: 'Check inverter settings and load', isFinal: true, outcome: 'escalate' },
    ],
  },
  {
    id: '16',
    name: 'Battery Combi',
    brand: 'Mastervolt',
    type: 'Combi Unit',
    category: 'inverters',
    subcategory: 'Combi',
    checklist: [
      { id: 's1', question: 'Is both inverter and charger working?', yesBranch: 's2', noBranch: 's3' },
      { id: 's2', question: 'Is transfer switch functioning?', yesBranch: 's4', noBranch: 's5' },
      { id: 's3', question: 'Identify which function failed', isFinal: true, outcome: 'escalate' },
      { id: 's4', question: 'System OK', isFinal: true, outcome: 'ok' },
      { id: 's5', question: 'Check transfer switch relay', isFinal: true, outcome: 'escalate' },
    ],
  },
];
