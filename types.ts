import React from 'react';

export enum RoomStatus {
  OCCUPIED = 'Occupied',
  VACANT = 'Vacant'
}

export interface Room {
  id: string;
  number: string;
  status: RoomStatus;
}

export interface NavItem {
  label: string;
  path: string;
  // Fixed: Added React import to fix 'Cannot find namespace React' error on line 16
  icon: React.ReactNode;
}
