import { useState } from 'react';
import { Hospital } from '../types/hospital';
import { Bed, Users, Phone, MapPin, AlertCircle, Search, Filter } from 'lucide-react';
import { HospitalDetail } from '../components/HospitalDetail';

interface HospitalsPageProps {
  hospitals: Hospital[];
}

export function HospitalsPage({ hospitals }: HospitalsPageProps) {
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEmergency, setFilterEmergency] = useState<boolean | null>(null);

  const filteredHospitals = hospitals.filter((hospital) => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterEmergency === null || hospital.emergencyService === filterEmergency;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Hospitals</h1>
        <p className="text-gray-600 dark:text-gray-400">Browse and manage all hospital facilities</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search hospitals by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterEmergency(null)}
            className={`px-4 py-3 rounded-lg font-medium transition-colors ${
              filterEmergency === null
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterEmergency(true)}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors ${
              filterEmergency === true
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <AlertCircle size={18} />
            Emergency
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Filter size={16} />
          <span>
            Showing {filteredHospitals.length} of {hospitals.length} hospitals
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHospitals.map((hospital) => {
          const occupancyRate = ((hospital.totalBeds - hospital.availableBeds) / hospital.totalBeds) * 100;
          const availableDoctors = hospital.doctors.filter(d => d.available).length;

          return (
            <div
              key={hospital.id}
              onClick={() => setSelectedHospital(hospital)}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {hospital.name}
                </h3>
                {hospital.emergencyService && (
                  <span className="flex items-center gap-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-semibold px-2 py-1 rounded-full">
                    <AlertCircle size={14} />
                    24/7
                  </span>
                )}
              </div>

              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-5">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gray-400 dark:text-gray-500" />
                  <span>{hospital.address}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone size={16} className="flex-shrink-0 text-gray-400 dark:text-gray-500" />
                  <span>{hospital.phone}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                    <Bed size={20} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Available Beds</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white">
                      {hospital.availableBeds}/{hospital.totalBeds}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg">
                    <Users size={20} className="text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Doctors On-Duty</p>
                    <p className="text-lg font-bold text-gray-800 dark:text-white">
                      {availableDoctors}/{hospital.doctors.length}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-2">
                  <span>Occupancy Rate</span>
                  <span className="font-semibold">{occupancyRate.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      occupancyRate > 90
                        ? 'bg-red-500 dark:bg-red-600'
                        : occupancyRate > 70
                        ? 'bg-yellow-500 dark:bg-yellow-600'
                        : 'bg-green-500 dark:bg-green-600'
                    }`}
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredHospitals.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-12 text-center border border-gray-200 dark:border-gray-700">
          <div className="bg-gray-100 dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No hospitals found</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {selectedHospital && (
        <HospitalDetail
          hospital={selectedHospital}
          onClose={() => setSelectedHospital(null)}
        />
      )}
    </div>
  );
}
