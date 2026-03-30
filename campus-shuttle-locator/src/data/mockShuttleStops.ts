import { ShuttleStop } from '../types/ShuttleStop';

// Mock data for the initial service-locator scaffold.
// Replace with real shuttle stop + accessibility metadata later.
export const MOCK_SHUTTLE_STOPS: ShuttleStop[] = [
  {
    id: 'main-hall',
    name: 'Main Hall (Front Entrance)',
    building: 'Main Hall',
    routeIds: ['Green', 'Blue'],
    distanceMeters: 120,
    nextArrivalMinutes: 4,
    accessibility: {
      wheelchairAccessible: true,
      stepFreeAccess: true,
      rampAvailable: true,
      elevatorAvailable: true,
      tactileGuidance: true,
    },
    notes:
      'Step-free path from the walkway to the accessible entrance; tactile paving near the stop curb.',
  },
  {
    id: 'science-wing',
    name: 'Science Wing (South Side)',
    building: 'Science Wing',
    routeIds: ['Blue'],
    distanceMeters: 310,
    nextArrivalMinutes: 7,
    accessibility: {
      wheelchairAccessible: true,
      stepFreeAccess: false,
      rampAvailable: false,
      elevatorAvailable: true,
      tactileGuidance: false,
    },
    notes:
      'Wheelchair access to the building is available via elevator, but the closest stop approach is not step-free.',
  },
  {
    id: 'library-stop',
    name: 'Library Stop (East Plaza)',
    building: 'University Library',
    routeIds: ['Green'],
    distanceMeters: 180,
    nextArrivalMinutes: 2,
    accessibility: {
      wheelchairAccessible: true,
      stepFreeAccess: true,
      rampAvailable: true,
      elevatorAvailable: true,
      tactileGuidance: true,
    },
    notes:
      'Step-free route from the plaza to the stop. Elevator access to level 2 stacks.',
  },
  {
    id: 'res-dorm',
    name: 'Residence Hall Stop (Accessible Parking)',
    building: 'Residence Hall',
    routeIds: ['Green'],
    distanceMeters: 520,
    nextArrivalMinutes: 9,
    accessibility: {
      wheelchairAccessible: true,
      stepFreeAccess: true,
      rampAvailable: true,
      elevatorAvailable: false,
      tactileGuidance: false,
    },
    notes:
      'Step-free access from accessible parking. Building entry uses ramps; no elevator on the immediate side.',
  },
  {
    id: 'gym-stop',
    name: 'Athletics Center Stop (North Ramp)',
    building: 'Athletics Center',
    routeIds: ['Blue'],
    distanceMeters: 260,
    nextArrivalMinutes: 6,
    accessibility: {
      wheelchairAccessible: true,
      stepFreeAccess: true,
      rampAvailable: true,
      elevatorAvailable: true,
      tactileGuidance: false,
    },
    notes: 'A north-side ramp connects the walkway to the stop area.',
  },
  {
    id: 'arts-center',
    name: 'Arts Center Stop (West Steps)',
    building: 'Arts Center',
    routeIds: ['Blue', 'Green'],
    distanceMeters: 430,
    nextArrivalMinutes: 11,
    accessibility: {
      wheelchairAccessible: false,
      stepFreeAccess: false,
      rampAvailable: false,
      elevatorAvailable: true,
      tactileGuidance: true,
    },
    notes:
      'This stop is near the west steps. Accessible entry exists via elevator, but this specific curb approach is not wheelchair-friendly.',
  },
];

