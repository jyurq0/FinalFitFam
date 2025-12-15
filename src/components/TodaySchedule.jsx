import { Calendar, Clock, MapPin, User, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TodaySchedule = ({ schedules = [], onViewAll }) => {
  const today = new Date().toISOString().split('T')[0];
  const todaySchedules = schedules.filter(s => s.date === today);

  if (todaySchedules.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Calendar className="text-blue-600" size={20} />
            </div>
            <h3 className="font-semibold text-gray-900">Today's Schedule</h3>
          </div>
          <button
            onClick={onViewAll}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View All
          </button>
        </div>
        <div className="text-center py-6 bg-gray-50 rounded-lg">
          <Calendar className="mx-auto text-gray-400 mb-2" size={32} />
          <p className="text-gray-500 text-sm">No workouts scheduled for today</p>
          <p className="text-gray-400 text-xs mt-1">Rest day or add a workout!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Calendar className="text-blue-600" size={20} />
          </div>
          <h3 className="font-semibold text-gray-900">Today's Schedule</h3>
        </div>
        <button
          onClick={onViewAll}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
        >
          View All
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="space-y-3">
        {todaySchedules.map((schedule) => (
          <motion.div
            key={schedule.id}
            whileHover={{ scale: 1.01 }}
            className={`p-4 rounded-lg border-2 transition-all ${
              schedule.type === 'match'
                ? 'border-purple-200 bg-purple-50'
                : schedule.type === 'recurring'
                ? 'border-blue-200 bg-blue-50'
                : 'border-gray-200 bg-gray-50'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {schedule.type === 'match' && (
                    <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-semibold rounded">
                      Match Meetup
                    </span>
                  )}
                  {schedule.type === 'recurring' && (
                    <span className="px-2 py-0.5 bg-blue-600 text-white text-xs font-semibold rounded">
                      Regular Workout
                    </span>
                  )}
                </div>
                <h5 className="font-semibold text-gray-900 mb-2">
                  {schedule.activity}
                </h5>
                <div className="space-y-1.5 text-sm">
                  {schedule.matchName && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <User size={14} className="text-gray-500" />
                      <span>With {schedule.matchName}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock size={14} className="text-gray-500" />
                    <span className="font-medium">{schedule.time}</span>
                  </div>
                  {schedule.location && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin size={14} className="text-gray-500" />
                      <span>{schedule.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TodaySchedule;
