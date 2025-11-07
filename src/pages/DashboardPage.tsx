import { Hospital } from '../types/hospital';
import { Building2, Bed, Users, AlertCircle, TrendingUp, Activity } from 'lucide-react';

interface DashboardPageProps {
  hospitals: Hospital[];
  onNavigate: (page: string) => void;
}

export function DashboardPage({ hospitals, onNavigate }: DashboardPageProps) {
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

  const criticalHospitals = hospitals.filter(h => {
    const occupancy = ((h.totalBeds - h.availableBeds) / h.totalBeds) * 100;
    return occupancy > 90;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Real-time overview of hospital resources and availability</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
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

        <div className="bg-gradient-to-br from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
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

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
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

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <AlertCircle size={28} />
            </div>
            <div className="text-right">
              <p className="text-orange-100 text-sm">Emergency Services</p>
              <p className="text-4xl font-bold">{emergencyHospitals}</p>
            </div>
          </div>
          <div className="text-sm text-orange-100">
            Available 24/7 emergency care
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Activity size={24} className="text-blue-500" />
              System Overview
            </h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Overall Bed Occupancy</span>
                <span className="font-semibold text-gray-900 dark:text-white">{overallOccupancy.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    overallOccupancy > 90 ? 'bg-red-500' : overallOccupancy > 70 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${overallOccupancy}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Doctor Availability</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {((availableDoctors / totalDoctors) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="h-3 rounded-full bg-purple-500 transition-all"
                  style={{ width: `${(availableDoctors / totalDoctors) * 100}%` }}
                />
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Emergency Ready</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{emergencyHospitals}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Critical Status</p>
                <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{criticalHospitals.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <TrendingUp size={24} className="text-green-500" />
              Quick Actions
            </h2>
          </div>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('hospitals')}
              className="w-full bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">View All Hospitals</p>
                  <p className="text-sm text-blue-600 dark:text-blue-500 mt-1">Browse {totalHospitals} hospitals</p>
                </div>
                <Building2 size={24} />
              </div>
            </button>
            <button
              onClick={() => onNavigate('doctors')}
              className="w-full bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">View All Doctors</p>
                  <p className="text-sm text-purple-600 dark:text-purple-500 mt-1">{availableDoctors} doctors available</p>
                </div>
                <Users size={24} />
              </div>
            </button>
            <button
              onClick={() => onNavigate('analytics')}
              className="w-full bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg p-4 transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">View Analytics</p>
                  <p className="text-sm text-green-600 dark:text-green-500 mt-1">Detailed insights & trends</p>
                </div>
                <TrendingUp size={24} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {criticalHospitals.length > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={24} className="text-orange-600 dark:text-orange-400" />
            <h2 className="text-xl font-bold text-orange-900 dark:text-orange-300">Critical Status Alert</h2>
          </div>
          <p className="text-orange-800 dark:text-orange-400 mb-4">
            The following hospitals have over 90% bed occupancy:
          </p>
          <div className="space-y-2">
            {criticalHospitals.map((hospital) => (
              <div
                key={hospital.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 flex items-center justify-between border border-orange-200 dark:border-orange-800"
              >
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{hospital.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {hospital.availableBeds} of {hospital.totalBeds} beds available
                  </p>
                </div>
                <span className="bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400 px-3 py-1 rounded-full text-sm font-semibold">
                  {(((hospital.totalBeds - hospital.availableBeds) / hospital.totalBeds) * 100).toFixed(0)}% Full
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
