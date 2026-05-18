// Mock data for Demo A: Clean Claim
export const demoAPatient = {
  patient_id: 'PT-10245',
  name: 'Maria Gonzalez',
  date_of_birth: '1985-06-14',
  gender: 'Female',
  address: '742 Oak Street, Portland, OR 97214',
  patient_account_number: 'PA-10245',
  relationship_to_subscriber: 'Self',
  missing_teeth: [],
  active_coverages: ['Delta Dental']
};

export const demoASubscriber = {
  subscriber_id: 'SUB-10245',
  name: 'Maria Gonzalez',
  date_of_birth: '1985-06-14',
  gender: 'Female',
  address: '742 Oak Street, Portland, OR 97214',
  plan_group_number: 'GRP-8834',
  employer_name: 'Portland Public Schools',
  relationship_to_patient: 'Self'
};

export const demoAInsurance = {
  payer_name: 'Delta Dental',
  payer_address: '123 Insurance Way, Seattle, WA 98101',
  payer_id: 'WDENC',
  plan_name: 'Delta Dental PPO',
  group_number: 'GRP-8834',
  coverage_status: 'Active',
  primary_or_secondary: 'Primary',
  requires_eob: false,
  attachment_rules: 'None for standard restorations'
};

export const demoAProcedure = {
  procedure_date: '2026-05-18',
  cdt_code: 'D2392',
  description: 'Resin-based composite - two surfaces, posterior',
  tooth_system: 'Universal',
  tooth_number_or_letter: '14',
  tooth_surface: 'O, D',
  oral_cavity_area: null,
  diagnosis_pointer: '1',
  quantity: 1,
  fee: 245,
  status_completed_or_in_progress: 'Completed'
};

export const demoAProvider = {
  provider_id: 'PROV-001',
  name: 'Dr. Amanda Lee, DDS',
  NPI: '1234567890',
  license_number: 'OR-DDS-45678',
  TIN: '98-7654321',
  specialty_code: '122300000X',
  address: '456 Dental Plaza, Suite 200, Portland, OR 97205',
  phone: '(503) 555-0123',
  treatment_location: 'Main Office',
  billing_entity: 'Lee Dental Practice PC'
};

// Mock data for Demo B: Complex Claim
export const demoBPatient = {
  patient_id: 'PT-10892',
  name: 'Ethan Chen',
  date_of_birth: '2017-03-22',
  gender: 'Male',
  address: '1245 Maple Drive, Portland, OR 97213',
  patient_account_number: 'PA-10892',
  relationship_to_subscriber: 'Child',
  missing_teeth: [],
  active_coverages: ['Delta Dental Primary', 'Guardian Dental Secondary']
};

export const demoBSubscriber = {
  subscriber_id: 'SUB-10890',
  name: 'David Chen',
  date_of_birth: '1982-11-08',
  gender: 'Male',
  address: '1245 Maple Drive, Portland, OR 97213',
  plan_group_number: 'GRP-4421',
  employer_name: 'Intel Corporation',
  relationship_to_patient: 'Parent'
};

export const demoBInsurancePrimary = {
  payer_name: 'Delta Dental',
  payer_address: '123 Insurance Way, Seattle, WA 98101',
  payer_id: 'WDENC',
  plan_name: 'Delta Dental PPO',
  group_number: 'GRP-4421',
  coverage_status: 'Active',
  primary_or_secondary: 'Primary',
  requires_eob: true,
  attachment_rules: 'EOB required when secondary coverage exists'
};

export const demoBInsuranceSecondary = {
  payer_name: 'Guardian Dental',
  payer_address: '789 Coverage Blvd, New York, NY 10001',
  payer_id: 'GUARD01',
  plan_name: 'Guardian PPO',
  group_number: 'GRP-9921',
  coverage_status: 'Active',
  primary_or_secondary: 'Secondary',
  requires_eob: true,
  attachment_rules: 'Primary EOB required for coordination of benefits'
};

export const demoBProcedure = {
  procedure_date: '2026-05-18',
  cdt_code: 'D7140',
  description: 'Extraction, erupted tooth or exposed root',
  tooth_system: 'Universal Primary',
  tooth_number_or_letter: 'K',
  tooth_surface: null,
  oral_cavity_area: null,
  diagnosis_pointer: '1',
  quantity: 1,
  fee: 185,
  status_completed_or_in_progress: 'Completed'
};

// Dashboard mock patients
export const dashboardPatients = [
  {
    id: 'PT-10245',
    name: 'Maria Gonzalez',
    procedure: 'Composite restoration completed',
    status: 'Ready for claim',
    demoLink: '/claim-intake/demo-a'
  },
  {
    id: 'PT-10892',
    name: 'Ethan Chen',
    procedure: 'Pediatric extraction, secondary coverage detected',
    status: 'Needs billing review',
    demoLink: '/claim-intake/demo-b'
  },
  {
    id: 'PT-10334',
    name: 'Jamal Reed',
    procedure: 'Crown prep',
    status: 'Attachment likely needed',
    demoLink: '#'
  }
];
