import { Hospital } from '../types/hospital';
import { X, MapPin, Phone, Bed, Users, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface HospitalDetailProps {
  hospital: Hospital;
  onClose: () => void;
}

export function HospitalDetail({ hospital, onClose }: HospitalDetailProps) {
  const occupancyRate = ((hospital.totalBeds - hospital.availableBeds) / hospital.totalBeds) * 100;
  const availableDoctors = hospital.doctors.filter(d => d.available);
  const unavailableDoctors = hospital.doctors.filter(d => !d.available);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-start z-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{hospital.name}</h2>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <MapPin size={16} />
                {hospital.address}
              </span>
              <span className="flex items-center gap-1">
                <Phone size={16} />
                {hospital.phone}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-300"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-500 dark:bg-blue-600 p-2 rounded-lg">
                  <Bed size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Bed Availability</p>
                </div>
              </div>
              <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                {hospital.availableBeds}
                <span className="text-lg text-blue-600 dark:text-blue-400">/{hospital.totalBeds}</span>
              </p>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-blue-700 dark:text-blue-300 mb-1">
                  <span>Occupancy</span>
                  <span className="font-semibold">{occupancyRate.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-blue-200 dark:bg-blue-800 rounded-full h-2">
                  <div
                    className="h-2 rounded-full bg-blue-600 dark:bg-blue-400"
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-500 dark:bg-green-600 p-2 rounded-lg">
                  <Users size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">Total Doctors</p>
                </div>
              </div>
              <p className="text-3xl font-bold text-green-900 dark:text-green-100">{hospital.doctors.length}</p>
              <p className="text-sm text-green-700 dark:text-green-300 mt-2">
                {availableDoctors.length} available now
              </p>
            </div>

            <div className={`rounded-lg p-4 border ${
              hospital.emergencyService
                ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                : 'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600'
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${
                  hospital.emergencyService ? 'bg-red-500 dark:bg-red-600' : 'bg-gray-400 dark:bg-gray-500'
                }`}>
                  <AlertCircle size={24} className="text-white" />
                </div>
                <div>
                  <p className={`text-sm font-medium ${
                    hospital.emergencyService ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    Emergency Service
                  </p>
                </div>
              </div>
              <p className={`text-2xl font-bold ${
                hospital.emergencyService ? 'text-red-900 dark:text-red-100' : 'text-gray-900 dark:text-gray-100'
              }`}>
                {hospital.emergencyService ? 'Available 24/7' : 'Not Available'}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Users size={24} />
              Medical Staff
            </h3>

            {availableDoctors.length > 0 && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
                  <CheckCircle size={16} />
                  Available Doctors ({availableDoctors.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {availableDoctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4"
                    >
                      <p className="font-semibold text-gray-800 dark:text-white">{doctor.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{doctor.specialization}</p>
                      <span className="inline-flex items-center gap-1 mt-2 text-xs text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
                        <CheckCircle size={12} />
                        Available
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {unavailableDoctors.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3 flex items-center gap-2">
                  <XCircle size={16} />
                  Currently Unavailable ({unavailableDoctors.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {unavailableDoctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className="bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg p-4"
                    >
                      <p className="font-semibold text-gray-800 dark:text-white">{doctor.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{doctor.specialization}</p>
                      <span className="inline-flex items-center gap-1 mt-2 text-xs text-gray-600 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full">
                        <XCircle size={12} />
                        Unavailable
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
