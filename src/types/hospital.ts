export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  available: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  totalBeds: number;
  availableBeds: number;
  emergencyService: boolean;
  doctors: Doctor[];
}
