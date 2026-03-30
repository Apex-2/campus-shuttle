export type ShuttleStopAccessibility = {
  wheelchairAccessible: boolean;
  stepFreeAccess: boolean;
  rampAvailable: boolean;
  elevatorAvailable: boolean;
  tactileGuidance: boolean;
};

export type ShuttleStop = {
  id: string;
  name: string;
  building: string;
  routeIds: string[];
  distanceMeters: number;
  nextArrivalMinutes: number;
  accessibility: ShuttleStopAccessibility;
  notes: string;
};

