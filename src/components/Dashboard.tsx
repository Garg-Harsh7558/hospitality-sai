import { Hospital } from '../types/hospital';
import { Building2, Bed, Users, AlertCircle } from 'lucide-react';

interface DashboardProps {
  hospitals: Hospital[];
}

export function Dashboard({ hospitals }: DashboardProps) {
  const totalHospitals = hospitals.length;
  const totalBeds = hospitals.reduce((sum, h) => sum + h.totalBeds, 0);
  const availableBeds = hospitals.reduce((sum, h) => sum + h.availableBeds, 0);
  const totalDoctors = hospitals.reduce((sum, h) => sum + h.doctors.length, 0);
  const availableDoctors = hospitals.reduce(
    (sum, h) => sum + h.doctors.filter(d => d.available).length,
    0
  );
  const emergencyHospitals = hospitals.filter(h => h.emergencyService).length;
  const overallOccupancy = ((totalBeds - availableBeds) / totalBeds) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Building2 size={28} />
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">Total Hospitals</p>
            <p className="text-4xl font-bold">{totalHospitals}</p>
          </div>
        </div>
        <div className="text-sm text-blue-100">
          {emergencyHospitals} with emergency services
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Bed size={28} />
          </div>
          <div className="text-right">
            <p className="text-green-100 text-sm">Available Beds</p>
            <p className="text-4xl font-bold">{availableBeds}</p>
          </div>
        </div>
        <div className="text-sm text-green-100">
          {totalBeds} total beds ({overallOccupancy.toFixed(1)}% occupied)
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <Users size={28} />
          </div>
          <div className="text-right">
            <p className="text-purple-100 text-sm">Available Doctors</p>
            <p className="text-4xl font-bold">{availableDoctors}</p>
          </div>
        </div>
        <div className="text-sm text-purple-100">
          {totalDoctors} total doctors
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-white bg-opacity-20 p-3 rounded-lg">
            <AlertCircle size={28} />
          </div>
          <div className="text-right">
            <p className="text-red-100 text-sm">Emergency Services</p>
            <p className="text-4xl font-bold">{emergencyHospitals}</p>
          </div>
        </div>
        <div className="text-sm text-red-100">
          Available 24/7 emergency care
        </div>
      </div>
    </div>
  );
}
