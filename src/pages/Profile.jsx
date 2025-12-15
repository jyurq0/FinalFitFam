import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import {
  Edit,
  LogOut,
  Crown,
  Settings,
  ChevronRight,
  Dumbbell,
  MapPin,
  Clock,
  Award,
  Save,
  X as XIcon,
  MessageSquare,
  Calendar,
} from 'lucide-react';
import UpgradeModal from '../components/UpgradeModal';
import PaymentModal from '../components/PaymentModal';
import WorkoutSchedule from '../components/WorkoutSchedule';

const Profile = () => {
  const { user, isPremium, logout, updateProfile, upgradeToPremium, getWorkoutSchedulesWithRecurring, saveWorkoutSchedules, workoutSchedules } = useAuth();

  // Get schedules - this will update whenever workoutSchedules changes
  const allSchedules = useMemo(() => {
    return getWorkoutSchedulesWithRecurring();
  }, [workoutSchedules, getWorkoutSchedulesWithRecurring]);
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [upgradeModal, setUpgradeModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [scheduleModal, setScheduleModal] = useState(false);
  const [editedData, setEditedData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    age: user?.age || '',
    location: user?.location || '',
    gym: user?.gym || '',
    fitnessGoals: user?.fitnessGoals || [],
    workoutTimes: user?.workoutTimes || [],
    bench: user?.bench || '',
    squat: user?.squat || '',
    deadlift: user?.deadlift || '',
    experience: user?.experience || '',
    trainingType: user?.trainingType || '',
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSave = () => {
    updateProfile(editedData);
    setIsEditing(false);
  };

  const handleUpgrade = () => {
    setUpgradeModal(false);
    setPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    upgradeToPremium();
    setPaymentModal(false);
  };

  const updateField = (field, value) => {
    setEditedData((prev) => ({ ...prev, [field]: value }));
  };

  if (isEditing) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <XIcon size={20} />
              Cancel
            </button>
            <h1 className="text-xl font-bold text-gray-900">Edit Profile</h1>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold"
            >
              <Save size={20} />
              Save
            </button>
          </div>
        </div>

        {/* Edit Form */}
        <div className="p-6 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                value={editedData.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                value={editedData.bio}
                onChange={(e) => updateField('bio', e.target.value)}
                className="input-field resize-none"
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age
                </label>
                <input
                  type="number"
                  value={editedData.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={editedData.location}
                  onChange={(e) => updateField('location', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gym
              </label>
              <input
                type="text"
                value={editedData.gym}
                onChange={(e) => updateField('gym', e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                  <button
                    key={level}
                    onClick={() => updateField('experience', level)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      editedData.experience === level
                        ? 'border-gray-900 bg-gray-100 text-gray-900'
                        : 'border-gray-200 hover:border-gray-400 text-gray-700'
                    }`}
                  >
                    <span className="text-sm font-medium">{level}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Training Type
              </label>
              <select
                value={editedData.trainingType}
                onChange={(e) => updateField('trainingType', e.target.value)}
                className="input-field"
              >
                <option value="">Select...</option>
                <option value="Powerlifting">Powerlifting</option>
                <option value="Bodybuilding">Bodybuilding</option>
                <option value="CrossFit">CrossFit</option>
                <option value="Hybrid Training">Hybrid Training</option>
                <option value="Calisthenics">Calisthenics</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Current Lifts (lbs)
              </label>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Bench
                  </label>
                  <input
                    type="number"
                    value={editedData.bench}
                    onChange={(e) => updateField('bench', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Squat
                  </label>
                  <input
                    type="number"
                    value={editedData.squat}
                    onChange={(e) => updateField('squat', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Deadlift
                  </label>
                  <input
                    type="number"
                    value={editedData.deadlift}
                    onChange={(e) => updateField('deadlift', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Profile Header */}
        <div className="bg-gray-900 px-6 pt-8 pb-24">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-1">
                {user?.name || 'Your Profile'}
              </h1>
              {isPremium && (
                <div className="flex items-center gap-2 text-white/90">
                  <Crown size={16} />
                  <span className="text-sm font-semibold">Premium Member</span>
                </div>
              )}
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-colors"
            >
              <Edit size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Profile Card */}
        <div className="px-6 -mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            {/* Profile Picture */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-3xl font-bold text-gray-900">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  {user?.name}, {user?.age}
                </h2>
                {user?.bio && (
                  <p className="text-gray-600 text-sm">{user.bio}</p>
                )}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              {user?.location && (
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={16} className="text-gray-500" />
                    <span className="text-xs font-medium text-gray-600">
                      Location
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.location}
                  </p>
                </div>
              )}

              {user?.gym && (
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Dumbbell size={16} className="text-gray-500" />
                    <span className="text-xs font-medium text-gray-600">
                      Gym
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.gym}
                  </p>
                </div>
              )}

              {user?.workoutTimes && user.workoutTimes.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={16} className="text-gray-500" />
                    <span className="text-xs font-medium text-gray-600">
                      Workout Time
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.workoutTimes[0]}
                  </p>
                </div>
              )}

              {user?.trainingType && (
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Award size={16} className="text-gray-500" />
                    <span className="text-xs font-medium text-gray-600">
                      Training
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.trainingType}
                  </p>
                </div>
              )}
            </div>

            {/* Lifting Stats */}
            {(user?.bench || user?.squat || user?.deadlift) && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Current Lifts
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {user.bench && (
                    <div className="text-center p-3 bg-gray-100 rounded-xl">
                      <p className="text-xs text-gray-600 mb-1">Bench</p>
                      <p className="text-lg font-bold text-gray-900">
                        {user.bench}
                      </p>
                      <p className="text-xs text-gray-500">lbs</p>
                    </div>
                  )}
                  {user.squat && (
                    <div className="text-center p-3 bg-gray-100 rounded-xl">
                      <p className="text-xs text-gray-600 mb-1">Squat</p>
                      <p className="text-lg font-bold text-gray-900">
                        {user.squat}
                      </p>
                      <p className="text-xs text-gray-500">lbs</p>
                    </div>
                  )}
                  {user.deadlift && (
                    <div className="text-center p-3 bg-gray-100 rounded-xl">
                      <p className="text-xs text-gray-600 mb-1">Deadlift</p>
                      <p className="text-lg font-bold text-gray-900">
                        {user.deadlift}
                      </p>
                      <p className="text-xs text-gray-500">lbs</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Subscription Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center">
                  <Crown size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {isPremium ? 'Premium Plan' : 'Free Plan'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {isPremium
                      ? 'Unlimited matches & messaging'
                      : '1 match every 3 weeks'}
                  </p>
                </div>
              </div>
            </div>

            {!isPremium && (
              <button
                onClick={() => setUpgradeModal(true)}
                className="w-full btn-primary"
              >
                Upgrade to Premium
              </button>
            )}
          </div>

          {/* Settings Menu */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
            <button
              onClick={() => setScheduleModal(true)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-gray-600" />
                <span className="font-medium text-gray-900">Workout Schedule</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            <div className="border-t border-gray-200" />

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Settings size={20} className="text-gray-600" />
                <span className="font-medium text-gray-900">Settings</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            <div className="border-t border-gray-200" />

            <button
              onClick={() => navigate('/feedback')}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageSquare size={20} className="text-gray-600" />
                <span className="font-medium text-gray-900">Send Feedback</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>

            <div className="border-t border-gray-200" />

            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <LogOut size={20} className="text-red-600" />
                <span className="font-medium text-red-600">Log Out</span>
              </div>
            </button>
          </div>

          {/* App Info */}
          <div className="text-center text-sm text-gray-500">
            <p>FitFam MVP v1.0.0</p>
            <p className="mt-1">Demo Mode - For Testing Only</p>
          </div>
        </div>
      </div>

      <WorkoutSchedule
        isOpen={scheduleModal}
        onClose={() => setScheduleModal(false)}
        schedules={allSchedules}
        onSaveSchedule={saveWorkoutSchedules}
      />

      <UpgradeModal
        isOpen={upgradeModal}
        onClose={() => setUpgradeModal(false)}
        onUpgrade={handleUpgrade}
        reason="general"
      />

      <PaymentModal
        isOpen={paymentModal}
        onClose={() => setPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />
    </>
  );
};

export default Profile;
