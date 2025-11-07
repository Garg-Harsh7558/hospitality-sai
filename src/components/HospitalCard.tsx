import { Hospital } from '../types/hospital';
import { Bed, Users, Phone, MapPin, AlertCircle } from 'lucide-react';

interface HospitalCardProps {
  hospital: Hospital;
  onClick: () => void;
}

export function HospitalCard({ hospital, onClick }: HospitalCardProps) {
  const occupancyRate = ((hospital.totalBeds - hospital.availableBeds) / hospital.totalBeds) * 100;
  const availableDoctors = hospital.doctors.filter(d => d.available).length;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer p-6 border border-gray-200"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{hospital.name}</h3>
        {hospital.emergencyService && (
          <span className="flex items-center gap-1 bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">
            <AlertCircle size={14} />
            Emergency
          </span>
        )}
      </div>

      <div className="space-y-3 text-sm text-gray-600">
        <div className="flex items-start gap-2">
          <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gray-400" />
          <span>{hospital.address}</span>
        </div>

        <div className="flex items-center gap-2">
          <Phone size={16} className="flex-shrink-0 text-gray-400" />
          <span>{hospital.phone}</span>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Bed size={20} className="text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Available Beds</p>
            <p className="text-lg font-bold text-gray-800">
              {hospital.availableBeds}/{hospital.totalBeds}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-green-100 p-2 rounded-lg">
            <Users size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Available Doctors</p>
            <p className="text-lg font-bold text-gray-800">
              {availableDoctors}/{hospital.doctors.length}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Occupancy Rate</span>
          <span className="font-semibold">{occupancyRate.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              occupancyRate > 90 ? 'bg-red-500' : occupancyRate > 70 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${occupancyRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}
