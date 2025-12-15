import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Plus, X, Clock, MapPin, User, ChevronLeft, ChevronRight } from 'lucide-react';

const WorkoutSchedule = ({ isOpen, onClose, schedules = [], onSaveSchedule }) => {
  console.log('📅 WorkoutSchedule component rendered');
  console.log('📅 isOpen:', isOpen);
  console.log('📅 Total schedules received:', schedules.length);
  console.log('📅 Schedules:', schedules);

  // Filter match meetups that are confirmed
  const matchMeetups = schedules.filter(s => s.type === 'match' && s.status === 'confirmed');
  console.log('📅 Match meetups (confirmed):', matchMeetups.length, matchMeetups);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    date: '',
    time: '',
    type: 'match', // match, personal, other
    matchName: '',
    activity: '',
    location: '',
    notes: '',
  });

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty slots for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const getSchedulesForDate = (date) => {
    if (!date) return [];
    const dateStr = date.toISOString().split('T')[0];
    return schedules.filter(s => s.date === dateStr);
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSameDay = (date1, date2) => {
    if (!date1 || !date2) return false;
    return date1.toDateString() === date2.toDateString();
  };

  const hasSchedule = (date) => {
    if (!date) return false;
    return getSchedulesForDate(date).length > 0;
  };

  const handlePrevMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1));
  };

  const handleAddSchedule = () => {
    if (!newSchedule.date || !newSchedule.time || !newSchedule.activity) return;

    onSaveSchedule({
      ...newSchedule,
      id: Date.now().toString(),
    });

    setNewSchedule({
      date: '',
      time: '',
      type: 'match',
      matchName: '',
      activity: '',
      location: '',
      notes: '',
    });
    setShowAddModal(false);
  };

  const handleDeleteSchedule = (scheduleId) => {
    const updatedSchedules = schedules.filter(s => s.id !== scheduleId);
    onSaveSchedule(updatedSchedules);
  };

  const days = getDaysInMonth(selectedDate);
  const selectedDateSchedules = getSchedulesForDate(selectedDate);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Calendar className="text-blue-600" size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Workout Schedule</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Calendar Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <h3 className="text-lg font-semibold text-gray-900">
                {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
              </h3>
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Calendar Grid */}
            <div>
              {/* Days of week header */}
              <div className="grid grid-cols-7 gap-2 mb-2">
                {daysOfWeek.map(day => (
                  <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  const hasEvents = hasSchedule(day);
                  const isSelected = isSameDay(day, selectedDate);
                  const isTodayDate = isToday(day);

                  return (
                    <button
                      key={index}
                      onClick={() => day && setSelectedDate(day)}
                      disabled={!day}
                      className={`
                        aspect-square p-2 rounded-lg text-sm font-medium transition-all relative
                        ${!day ? 'invisible' : ''}
                        ${isSelected ? 'bg-blue-600 text-white' : ''}
                        ${!isSelected && isTodayDate ? 'bg-blue-100 text-blue-600' : ''}
                        ${!isSelected && !isTodayDate && day ? 'hover:bg-gray-100 text-gray-900' : ''}
                        ${!isSelected && !isTodayDate && !day ? 'text-gray-400' : ''}
                      `}
                    >
                      {day && day.getDate()}
                      {hasEvents && (
                        <div className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                          isSelected ? 'bg-white' : 'bg-blue-600'
                        }`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Schedule Button */}
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus size={20} />
              Add Workout Schedule
            </button>

            {/* Schedules for Selected Date */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">
                Schedule for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </h4>

              {selectedDateSchedules.length === 0 ? (
                <div className="text-center py-8 bg-gray-50 rounded-lg">
                  <Calendar className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="text-gray-500 text-sm">No workouts scheduled</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateSchedules.map((schedule) => (
                    <div
                      key={schedule.id}
                      className={`p-4 rounded-lg border-2 ${
                        schedule.type === 'match'
                          ? 'border-purple-200 bg-purple-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {schedule.type === 'match' && (
                              <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-semibold rounded">
                                Match Meetup
                              </span>
                            )}
                          </div>
                          <h5 className="font-semibold text-gray-900">{schedule.activity}</h5>
                        </div>
                        <button
                          onClick={() => handleDeleteSchedule(schedule.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>

                      <div className="space-y-2 text-sm">
                        {schedule.matchName && (
                          <div className="flex items-center gap-2 text-gray-700">
                            <User size={16} className="text-gray-500" />
                            <span>With {schedule.matchName}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-gray-700">
                          <Clock size={16} className="text-gray-500" />
                          <span>{schedule.time}</span>
                        </div>
                        {schedule.location && (
                          <div className="flex items-center gap-2 text-gray-700">
                            <MapPin size={16} className="text-gray-500" />
                            <span>{schedule.location}</span>
                          </div>
                        )}
                        {schedule.notes && (
                          <p className="text-gray-600 mt-2 text-xs italic">
                            {schedule.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Add Schedule Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Add Workout</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'match', label: 'Match' },
                      { value: 'personal', label: 'Personal' },
                      { value: 'other', label: 'Other' },
                    ].map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setNewSchedule(prev => ({ ...prev, type: type.value }))}
                        className={`px-3 py-2 rounded-lg border-2 transition-all text-sm font-medium ${
                          newSchedule.type === type.value
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={newSchedule.date}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time *
                  </label>
                  <input
                    type="time"
                    value={newSchedule.time}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {newSchedule.type === 'match' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Match Name
                    </label>
                    <input
                      type="text"
                      value={newSchedule.matchName}
                      onChange={(e) => setNewSchedule(prev => ({ ...prev, matchName: e.target.value }))}
                      placeholder="Who are you meeting?"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Activity *
                  </label>
                  <input
                    type="text"
                    value={newSchedule.activity}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, activity: e.target.value }))}
                    placeholder="e.g., Leg Day, Chest & Triceps"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={newSchedule.location}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Gym name or location"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes
                  </label>
                  <textarea
                    value={newSchedule.notes}
                    onChange={(e) => setNewSchedule(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Additional notes..."
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSchedule}
                  disabled={!newSchedule.date || !newSchedule.time || !newSchedule.activity}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Add
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  );
};

export default WorkoutSchedule;
