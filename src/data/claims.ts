import { Claim } from '../types/claims';

export const DUMMY_CLAIMS: Claim[] = [
  {
    id: '1',
    displayId: '#789123',
    patientName: 'John Valera',
    amount: 1250.0,
    status: 'Approved',
    date: '08/15/2023',
    submittedDate: 'Jan 15, 2024',
    totalAmountClaimed: 1500.0,
    totalAmountApproved: 1350.0,
    amountPaid: 1350.0,
    patientDetails: {
      name: 'John Doe',
      policyNumber: 'POL-98765432I',
      provider: 'City General Hospital',
    },
    claimedItems: [
      {
        name: 'Consultation Fee',
        dateOfService: 'Jan 10, 2024',
        billed: 250.0,
        covered: 250.0,
      },
      {
        name: 'Medication: Rx-Abilify',
        dateOfService: 'Jan 10, 2024',
        billed: 250.0,
        covered: 100.0,
      },
    ],
    documents: [
      {
        name: "Doctor's Note.pdf",
        size: '2.1 MB',
      },
      {
        name: 'Pharmacy Receipt.pdf',
        size: '453KB',
      },
    ],
  },
  {
    id: '2',
    displayId: '#789124',
    patientName: 'Marcus Holloway',
    amount: 85.5,
    status: 'Pending',
    date: '08/12/2023',
    submittedDate: 'Jan 12, 2024',
    totalAmountClaimed: 85.5,
    totalAmountApproved: 0,
    amountPaid: 0,
    patientDetails: {
      name: 'Marcus Holloway',
      policyNumber: 'POL-12345678',
      provider: 'Metro Medical Center',
    },
    claimedItems: [
      {
        name: 'Lab Test',
        dateOfService: 'Jan 08, 2024',
        billed: 85.5,
        covered: 0,
      },
    ],
    documents: [
      {
        name: 'Lab Results.pdf',
        size: '1.2 MB',
      },
    ],
  },
  {
    id: '3',
    displayId: '#789125',
    patientName: 'Ava Chen',
    amount: 430.0,
    status: 'Denied',
    date: '08/08/2023',
    submittedDate: 'Jan 08, 2024',
    totalAmountClaimed: 430.0,
    totalAmountApproved: 0,
    amountPaid: 0,
    patientDetails: {
      name: 'Ava Chen',
      policyNumber: 'POL-87654321',
      provider: 'Regional Health Clinic',
    },
    claimedItems: [
      {
        name: 'Physiotherapy Session',
        dateOfService: 'Jan 05, 2024',
        billed: 430.0,
        covered: 0,
      },
    ],
    documents: [
      {
        name: 'Treatment Plan.pdf',
        size: '890KB',
      },
    ],
  },
  {
    id: '4',
    displayId: '#789126',
    patientName: 'Leo Rivera',
    amount: 99.99,
    status: 'Approved',
    date: '08/05/2023',
    submittedDate: 'Jan 05, 2024',
    totalAmountClaimed: 99.99,
    totalAmountApproved: 99.99,
    amountPaid: 99.99,
    patientDetails: {
      name: 'Leo Rivera',
      policyNumber: 'POL-55667788',
      provider: 'Family Care Practice',
    },
    claimedItems: [
      {
        name: 'General Checkup',
        dateOfService: 'Jan 03, 2024',
        billed: 99.99,
        covered: 99.99,
      },
    ],
    documents: [
      {
        name: 'Medical Report.pdf',
        size: '1.5 MB',
      },
    ],
  },
  {
    id: '5',
    displayId: '#789127',
    patientName: 'Sofia Petrova',
    amount: 1800.75,
    status: 'Approved',
    date: '07/28/2023',
    submittedDate: 'Jul 28, 2023',
    totalAmountClaimed: 2000.0,
    totalAmountApproved: 1800.75,
    amountPaid: 1800.75,
    patientDetails: {
      name: 'Sofia Petrova',
      policyNumber: 'POL-99887766',
      provider: 'Advanced Care Hospital',
    },
    claimedItems: [
      {
        name: 'Surgery Consultation',
        dateOfService: 'Jul 25, 2023',
        billed: 1500.0,
        covered: 1300.75,
      },
      {
        name: 'Post-op Medication',
        dateOfService: 'Jul 26, 2023',
        billed: 500.0,
        covered: 500.0,
      },
    ],
    documents: [
      {
        name: 'Surgery Report.pdf',
        size: '3.2 MB',
      },
      {
        name: 'Prescription.pdf',
        size: '256KB',
      },
    ],
  },
];
