import { useState, useMemo } from 'react';
import { Hospital } from '../types/hospital';
import { Users, Search, CheckCircle, XCircle, Building2, Stethoscope } from 'lucide-react';

interface DoctorsPageProps {
  hospitals: Hospital[];
}

export function DoctorsPage({ hospitals }: DoctorsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'unavailable'>('all');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');

  const allDoctors = useMemo(() => {
    return hospitals.flatMap(hospital =>
      hospital.doctors.map(doctor => ({
        ...doctor,
        hospitalName: hospital.name,
        hospitalId: hospital.id,
      }))
    );
  }, [hospitals]);

  const specializations = useMemo(() => {
    const specs = new Set(allDoctors.map(d => d.specialization));
    return Array.from(specs).sort();
  }, [allDoctors]);

  const filteredDoctors = useMemo(() => {
    return allDoctors.filter(doctor => {
      const matchesSearch =
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.hospitalName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === 'all' ||
        (filterStatus === 'available' && doctor.available) ||
        (filterStatus === 'unavailable' && !doctor.available);

      const matchesSpecialization =
        selectedSpecialization === 'all' ||
        doctor.specialization === selectedSpecialization;

      return matchesSearch && matchesStatus && matchesSpecialization;
    });
  }, [allDoctors, searchTerm, filterStatus, selectedSpecialization]);

  const stats = useMemo(() => {
    const available = allDoctors.filter(d => d.available).length;
    return {
      total: allDoctors.length,
      available,
      unavailable: allDoctors.length - available,
      specializations: specializations.length,
    };
  }, [allDoctors, specializations]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Doctors</h1>
        <p className="text-gray-600 dark:text-gray-400">Complete directory of medical professionals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Users size={24} />
            <span className="text-sm opacity-90">Total Doctors</span>
          </div>
          <p className="text-3xl font-bold">{stats.total}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle size={24} />
            <span className="text-sm opacity-90">Available</span>
          </div>
          <p className="text-3xl font-bold">{stats.available}</p>
        </div>

        <div className="bg-gradient-to-br from-gray-500 to-gray-600 dark:from-gray-600 dark:to-gray-700 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3 mb-2">
            <XCircle size={24} />
            <span className="text-sm opacity-90">Unavailable</span>
          </div>
          <p className="text-3xl font-bold">{stats.unavailable}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Stethoscope size={24} />
            <span className="text-sm opacity-90">Specializations</span>
          </div>
          <p className="text-3xl font-bold">{stats.specializations}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="space-y-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by doctor name, specialization, or hospital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              All Status
            </button>
            <button
              onClick={() => setFilterStatus('available')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'available'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <CheckCircle size={16} />
              Available
            </button>
            <button
              onClick={() => setFilterStatus('unavailable')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                filterStatus === 'unavailable'
                  ? 'bg-gray-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <XCircle size={16} />
              Unavailable
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter by Specialization
            </label>
            <select
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Specializations</option>
              {specializations.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredDoctors.length} of {allDoctors.length} doctors
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDoctors.map((doctor) => (
          <div
            key={`${doctor.hospitalId}-${doctor.id}`}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  doctor.available
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  <Users size={24} className={
                    doctor.available
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-gray-400 dark:text-gray-500'
                  } />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{doctor.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{doctor.specialization}</p>
                </div>
              </div>
              {doctor.available ? (
                <span className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold px-2 py-1 rounded-full">
                  <CheckCircle size={12} />
                  Available
                </span>
              ) : (
                <span className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-semibold px-2 py-1 rounded-full">
                  <XCircle size={12} />
                  Busy
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
              <Building2 size={16} className="flex-shrink-0" />
              <span className="truncate">{doctor.hospitalName}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-12 text-center border border-gray-200 dark:border-gray-700">
          <div className="bg-gray-100 dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-gray-400 dark:text-gray-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No doctors found</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
}
