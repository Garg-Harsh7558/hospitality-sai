import { Hospital } from '../types/hospital';
import { HospitalCard } from './HospitalCard';

interface HospitalListProps {
  hospitals: Hospital[];
  onSelectHospital: (hospital: Hospital) => void;
}

export function HospitalList({ hospitals, onSelectHospital }: HospitalListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {hospitals.map((hospital) => (
        <HospitalCard
          key={hospital.id}
          hospital={hospital}
          onClick={() => onSelectHospital(hospital)}
        />
      ))}
    </div>
  );
}
