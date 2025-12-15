import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { mockProfiles } from '../data/mockData';
import ProfileCard from '../components/ProfileCard';
import UpgradeModal from '../components/UpgradeModal';
import PaymentModal from '../components/PaymentModal';
import TodaySchedule from '../components/TodaySchedule';
import WorkoutSchedule from '../components/WorkoutSchedule';
import { Heart, X, Sparkles } from 'lucide-react';

const Feed = () => {
  const { user, isPremium, addMatch, matchCount, upgradeToPremium, getWorkoutSchedulesWithRecurring, saveWorkoutSchedules, workoutSchedules } = useAuth();

  // Get schedules - this will update whenever workoutSchedules changes
  const allSchedules = useMemo(() => {
    return getWorkoutSchedulesWithRecurring();
  }, [workoutSchedules, getWorkoutSchedulesWithRecurring]);

  const [profiles, setProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [upgradeModal, setUpgradeModal] = useState({
    isOpen: false,
    reason: 'general',
  });
  const [matchModal, setMatchModal] = useState({
    isOpen: false,
    profile: null,
  });
  const [paymentModal, setPaymentModal] = useState(false);
  const [scheduleModal, setScheduleModal] = useState(false);

  useEffect(() => {
    // Filter out the current user and shuffle profiles
    const filteredProfiles = mockProfiles.filter((p) => p.id !== user?.id);
    setProfiles(filteredProfiles);
  }, [user]);

  const currentProfile = profiles[currentIndex];

  const handleLike = (profile) => {
    const result = addMatch(profile);

    if (!result.success && result.reason === 'limit_reached') {
      setUpgradeModal({ isOpen: true, reason: 'limit_reached' });
      return;
    }

    if (result.success) {
      // Simulate a match (50% chance for demo)
      const isMatch = Math.random() > 0.5;

      if (isMatch) {
        setMatchModal({ isOpen: true, profile });
        setTimeout(() => {
          if (!isPremium) {
            setUpgradeModal({ isOpen: true, reason: 'match_success' });
          }
        }, 2000);
      }
    }

    // Move to next profile
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 300);
  };

  const handlePass = (profile) => {
    setCurrentIndex((prev) => prev + 1);
  };

  const handleUpgrade = () => {
    setUpgradeModal({ isOpen: false, reason: 'general' });
    setPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    upgradeToPremium();
    setPaymentModal(false);
  };

  if (!currentProfile) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">FitFam</h1>
        </div>

        <div className="p-4">
          {/* Today's Schedule Widget */}
          <TodaySchedule
            schedules={allSchedules}
            onViewAll={() => setScheduleModal(true)}
          />

          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles size={32} className="text-gray-900" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No more profiles!
            </h2>
            <p className="text-gray-600 mb-6">
              Check back later for new gym partners
            </p>
            <button
              onClick={() => setCurrentIndex(0)}
              className="btn-primary"
            >
              Start Over
            </button>
          </div>
        </div>

        <WorkoutSchedule
          isOpen={scheduleModal}
          onClose={() => setScheduleModal(false)}
          schedules={allSchedules}
          onSaveSchedule={saveWorkoutSchedules}
        />
      </div>
    );
  }

  return (
    <>
      <div className="h-screen bg-gray-50 overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                FitFam
              </h1>
              <p className="text-sm text-gray-600">
                {isPremium ? (
                  <span className="text-gray-900 font-semibold">
                    Premium Member ✨
                  </span>
                ) : (
                  <span>
                    Free: {matchCount}/1 matches this period
                  </span>
                )}
              </p>
            </div>
            {!isPremium && (
              <button
                onClick={() =>
                  setUpgradeModal({ isOpen: true, reason: 'general' })
                }
                className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold hover:bg-gray-800 hover:shadow-lg transition-all"
              >
                Upgrade
              </button>
            )}
          </div>
        </div>

        {/* Cards Stack */}
        <div className="relative h-[calc(100vh-150px)] p-4">
          <AnimatePresence>
            {profiles
              .slice(currentIndex, currentIndex + 3)
              .reverse()
              .map((profile, index) => {
                const reverseIndex = 2 - index;
                const scale = 1 - reverseIndex * 0.05;
                const y = reverseIndex * 10;

                return (
                  <ProfileCard
                    key={profile.id}
                    profile={profile}
                    onLike={handleLike}
                    onPass={handlePass}
                    style={{
                      scale,
                      y,
                      zIndex: -reverseIndex,
                    }}
                  />
                );
              })}
          </AnimatePresence>
        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-24 left-0 right-0 flex items-center justify-center gap-6 px-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handlePass(currentProfile)}
            className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-red-500 hover:bg-red-50 transition-colors"
          >
            <X size={32} className="text-red-500" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleLike(currentProfile)}
            className="w-20 h-20 bg-gray-900 rounded-full shadow-xl flex items-center justify-center hover:shadow-2xl transition-shadow"
          >
            <Heart size={36} className="text-white" fill="white" />
          </motion.button>
        </div>
      </div>

      {/* Match Modal */}
      <AnimatePresence>
        {matchModal.isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMatchModal({ isOpen: false, profile: null })}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="text-center"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{ duration: 0.5 }}
                  className="text-8xl mb-6"
                >
                  🎉
                </motion.div>
                <h2 className="text-5xl font-bold text-white mb-4">
                  It's a Match!
                </h2>
                <p className="text-xl text-white/90 mb-8">
                  You and {matchModal.profile?.name} liked each other
                </p>
                {!isPremium && (
                  <button
                    onClick={() => {
                      setMatchModal({ isOpen: false, profile: null });
                      setUpgradeModal({ isOpen: true, reason: 'match_success' });
                    }}
                    className="btn-primary text-lg"
                  >
                    Upgrade to Message
                  </button>
                )}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={upgradeModal.isOpen}
        onClose={() => setUpgradeModal({ isOpen: false, reason: 'general' })}
        onUpgrade={handleUpgrade}
        reason={upgradeModal.reason}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentModal}
        onClose={() => setPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />
    </>
  );
};

export default Feed;
