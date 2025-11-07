import { useMemo } from 'react';
import { Hospital } from '../types/hospital';
import { Appointment } from '../types/appointment';
import { TrendingUp, TrendingDown, Activity, BarChart3, PieChart, Users, Building2, Calendar } from 'lucide-react';

interface AnalyticsPageProps {
  hospitals: Hospital[];
  appointments: Appointment[];
}

export function AnalyticsPage({ hospitals, appointments }: AnalyticsPageProps) {
  const analytics = useMemo(() => {
    const totalBeds = hospitals.reduce((sum, h) => sum + h.totalBeds, 0);
    const availableBeds = hospitals.reduce((sum, h) => sum + h.availableBeds, 0);
    const occupancyRate = ((totalBeds - availableBeds) / totalBeds) * 100;

    const totalDoctors = hospitals.reduce((sum, h) => sum + h.doctors.length, 0);
    const availableDoctors = hospitals.reduce(
      (sum, h) => sum + h.doctors.filter(d => d.available).length,
      0
    );

    const emergencyHospitals = hospitals.filter(h => h.emergencyService).length;

    const hospitalsByOccupancy = [...hospitals]
      .map(h => ({
        name: h.name,
        occupancy: ((h.totalBeds - h.availableBeds) / h.totalBeds) * 100,
        availableBeds: h.availableBeds,
        totalBeds: h.totalBeds,
      }))
      .sort((a, b) => b.occupancy - a.occupancy);

    const scheduledAppointments = appointments.filter(a => a.status === 'scheduled').length;
    const completedAppointments = appointments.filter(a => a.status === 'completed').length;
    const cancelledAppointments = appointments.filter(a => a.status === 'cancelled').length;

    const appointmentsByType = {
      consultation: appointments.filter(a => a.type === 'consultation').length,
      followUp: appointments.filter(a => a.type === 'follow-up').length,
      emergency: appointments.filter(a => a.type === 'emergency').length,
      surgery: appointments.filter(a => a.type === 'surgery').length,
    };

    const specializationCounts = hospitals.reduce((acc, hospital) => {
      hospital.doctors.forEach(doctor => {
        acc[doctor.specialization] = (acc[doctor.specialization] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);

    const topSpecializations = Object.entries(specializationCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    return {
      occupancyRate,
      totalBeds,
      availableBeds,
      totalDoctors,
      availableDoctors,
      emergencyHospitals,
      hospitalsByOccupancy,
      scheduledAppointments,
      completedAppointments,
      cancelledAppointments,
      appointmentsByType,
      topSpecializations,
    };
  }, [hospitals, appointments]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">Comprehensive insights and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Bed Occupancy Rate</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {analytics.occupancyRate.toFixed(1)}%
              </p>
            </div>
            <div className={`p-3 rounded-lg ${
              analytics.occupancyRate > 85
                ? 'bg-red-100 dark:bg-red-900/30'
                : analytics.occupancyRate > 70
                ? 'bg-yellow-100 dark:bg-yellow-900/30'
                : 'bg-green-100 dark:bg-green-900/30'
            }`}>
              <Activity size={28} className={
                analytics.occupancyRate > 85
                  ? 'text-red-600 dark:text-red-400'
                  : analytics.occupancyRate > 70
                  ? 'text-yellow-600 dark:text-yellow-400'
                  : 'text-green-600 dark:text-green-400'
              } />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp size={16} className="text-green-500" />
            <span className="text-gray-600 dark:text-gray-400">
              {analytics.totalBeds - analytics.availableBeds} beds occupied
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Doctor Availability</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {((analytics.availableDoctors / analytics.totalDoctors) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <Users size={28} className="text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              {analytics.availableDoctors} of {analytics.totalDoctors} available
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Appointment Rate</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {((analytics.completedAppointments / appointments.length) * 100).toFixed(1)}%
              </p>
            </div>
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <Calendar size={28} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp size={16} className="text-green-500" />
            <span className="text-gray-600 dark:text-gray-400">
              {analytics.completedAppointments} completed
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 size={24} className="text-blue-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Hospital Occupancy Rates</h2>
          </div>
          <div className="space-y-4">
            {analytics.hospitalsByOccupancy.map((hospital, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                    {hospital.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {hospital.availableBeds}/{hospital.totalBeds}
                    </span>
                    <span className={`text-sm font-semibold ${
                      hospital.occupancy > 90
                        ? 'text-red-600 dark:text-red-400'
                        : hospital.occupancy > 70
                        ? 'text-yellow-600 dark:text-yellow-400'
                        : 'text-green-600 dark:text-green-400'
                    }`}>
                      {hospital.occupancy.toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      hospital.occupancy > 90
                        ? 'bg-red-500'
                        : hospital.occupancy > 70
                        ? 'bg-yellow-500'
                        : 'bg-green-500'
                    }`}
                    style={{ width: `${hospital.occupancy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6">
            <PieChart size={24} className="text-purple-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Appointment Distribution</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {analytics.appointmentsByType.consultation}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Consultation</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Regular checkups</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                {((analytics.appointmentsByType.consultation / appointments.length) * 100).toFixed(0)}%
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {analytics.appointmentsByType.followUp}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Follow-up</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Post-treatment</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                {((analytics.appointmentsByType.followUp / appointments.length) * 100).toFixed(0)}%
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {analytics.appointmentsByType.emergency}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Emergency</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Urgent care</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                {((analytics.appointmentsByType.emergency / appointments.length) * 100).toFixed(0)}%
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {analytics.appointmentsByType.surgery}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Surgery</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Procedures</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                {((analytics.appointmentsByType.surgery / appointments.length) * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6">
            <Users size={24} className="text-green-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Top Specializations</h2>
          </div>
          <div className="space-y-3">
            {analytics.topSpecializations.map(([specialization, count], index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">{specialization}</span>
                </div>
                <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                  {count} doctors
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6">
            <Building2 size={24} className="text-orange-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">System Highlights</h2>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-blue-900 dark:text-blue-300">Emergency Coverage</span>
                <TrendingUp size={16} className="text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                {analytics.emergencyHospitals}/{hospitals.length}
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
                {((analytics.emergencyHospitals / hospitals.length) * 100).toFixed(0)}% coverage
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-900 dark:text-green-300">Available Resources</span>
                <TrendingUp size={16} className="text-green-600 dark:text-green-400" />
              </div>
              <p className="text-2xl font-bold text-green-900 dark:text-green-100">
                {analytics.availableBeds} beds
              </p>
              <p className="text-xs text-green-700 dark:text-green-400 mt-1">
                {analytics.availableDoctors} doctors on duty
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-purple-900 dark:text-purple-300">Success Rate</span>
                {analytics.completedAppointments > analytics.cancelledAppointments ? (
                  <TrendingUp size={16} className="text-purple-600 dark:text-purple-400" />
                ) : (
                  <TrendingDown size={16} className="text-purple-600 dark:text-purple-400" />
                )}
              </div>
              <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                {((analytics.completedAppointments / (analytics.completedAppointments + analytics.cancelledAppointments)) * 100).toFixed(0)}%
              </p>
              <p className="text-xs text-purple-700 dark:text-purple-400 mt-1">
                {analytics.scheduledAppointments} upcoming appointments
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
