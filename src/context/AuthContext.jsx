import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isPremium, setIsPremium] = useState(false);
  const [matchCount, setMatchCount] = useState(0);
  const [matches, setMatches] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [workoutSchedules, setWorkoutSchedules] = useState([]);
  const [pendingSchedules, setPendingSchedules] = useState([]);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('fitnessAppUser');
    const savedPremium = localStorage.getItem('isPremium');
    const savedMatches = localStorage.getItem('matches');
    const savedMatchCount = localStorage.getItem('matchCount');
    const savedSchedules = localStorage.getItem('workoutSchedules');
    const savedPending = localStorage.getItem('pendingSchedules');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    if (savedPremium) {
      setIsPremium(JSON.parse(savedPremium));
    }
    if (savedMatches) {
      setMatches(JSON.parse(savedMatches));
    }
    if (savedMatchCount) {
      setMatchCount(JSON.parse(savedMatchCount));
    }
    if (savedSchedules) {
      setWorkoutSchedules(JSON.parse(savedSchedules));
    }
    if (savedPending) {
      setPendingSchedules(JSON.parse(savedPending));
    }
  }, []);

  const login = (email, password) => {
    // Mock login - in real app, this would call an API
    const mockUser = {
      id: '1',
      email,
      name: 'Demo User',
      isNew: false,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('fitnessAppUser', JSON.stringify(mockUser));
    return true;
  };

  const signup = (email, password) => {
    // Mock signup
    const mockUser = {
      id: Date.now().toString(),
      email,
      name: '',
      isNew: true, // Flag to show onboarding
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('fitnessAppUser', JSON.stringify(mockUser));
    return true;
  };

  const completeOnboarding = (profileData) => {
    const updatedUser = {
      ...user,
      ...profileData,
      isNew: false,
    };
    setUser(updatedUser);
    localStorage.setItem('fitnessAppUser', JSON.stringify(updatedUser));
  };

  const updateProfile = (profileData) => {
    const updatedUser = {
      ...user,
      ...profileData,
    };
    setUser(updatedUser);
    localStorage.setItem('fitnessAppUser', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setIsPremium(false);
    setMatchCount(0);
    setMatches([]);
    setWorkoutSchedules([]);
    setPendingSchedules([]);
    localStorage.removeItem('fitnessAppUser');
    localStorage.removeItem('isPremium');
    localStorage.removeItem('matches');
    localStorage.removeItem('matchCount');
    localStorage.removeItem('workoutSchedules');
    localStorage.removeItem('pendingSchedules');
  };

  const addMatch = (matchedUser) => {
    // Free users can only have 1 match every 3 weeks
    if (!isPremium && matchCount >= 1) {
      return { success: false, reason: 'limit_reached' };
    }

    const newMatch = {
      ...matchedUser,
      matchedAt: new Date().toISOString(),
      canMessage: isPremium,
    };

    const updatedMatches = [...matches, newMatch];
    setMatches(updatedMatches);
    setMatchCount(matchCount + 1);

    localStorage.setItem('matches', JSON.stringify(updatedMatches));
    localStorage.setItem('matchCount', JSON.stringify(matchCount + 1));

    return { success: true, match: newMatch };
  };

  const upgradeToPremium = () => {
    setIsPremium(true);
    // Unlock messaging for all existing matches
    const updatedMatches = matches.map(match => ({
      ...match,
      canMessage: true,
    }));
    setMatches(updatedMatches);
    localStorage.setItem('isPremium', JSON.stringify(true));
    localStorage.setItem('matches', JSON.stringify(updatedMatches));
  };

  const generateRecurringWorkouts = () => {
    // Generate recurring workouts based on user's workout times
    if (!user?.workoutTimes || user.workoutTimes.length === 0) return [];

    const recurring = [];
    const today = new Date();

    // Generate workouts for the next 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday

      // Skip if there's already a confirmed match meetup on this day
      const dateStr = date.toISOString().split('T')[0];
      const hasMatchMeetup = workoutSchedules.some(
        s => s.date === dateStr && s.type === 'match' && s.status === 'confirmed'
      );

      if (hasMatchMeetup) continue;

      // Add workout if it matches user's usual workout days
      // Assuming most people workout 3-5 days a week (Mon, Wed, Fri + Tue, Thu)
      if (dayOfWeek >= 1 && dayOfWeek <= 5) { // Weekdays
        // Get a default time if available
        const timeStr = user.workoutTimes[0] || '17:00';
        recurring.push({
          id: `recurring-${dateStr}`,
          type: 'recurring',
          date: dateStr,
          time: timeStr,
          activity: user.trainingType || 'Workout',
          location: user.gym || '',
          notes: 'Regular workout session',
        });
      }
    }

    return recurring;
  };

  const getWorkoutSchedulesWithRecurring = () => {
    const recurring = generateRecurringWorkouts();
    const combined = [...workoutSchedules, ...recurring];
    console.log('🔄 getWorkoutSchedulesWithRecurring called');
    console.log('🔄 workoutSchedules from state:', workoutSchedules);
    console.log('🔄 recurring generated:', recurring.length);
    console.log('🔄 combined total:', combined.length);
    return combined;
  };

  const proposeSchedule = (schedule) => {
    // Add to pending schedules with status 'pending'
    const proposal = {
      ...schedule,
      status: 'pending',
      proposedBy: user?.id,
      proposedAt: new Date().toISOString(),
    };

    const updatedPending = [...pendingSchedules, proposal];
    setPendingSchedules(updatedPending);
    localStorage.setItem('pendingSchedules', JSON.stringify(updatedPending));

    return proposal;
  };

  const approveSchedule = (scheduleId) => {
    console.log('📋 approveSchedule called with ID:', scheduleId);
    console.log('📋 Current pendingSchedules:', pendingSchedules);

    // Find the pending schedule
    const schedule = pendingSchedules.find(s => s.id === scheduleId);
    if (!schedule) {
      console.error('❌ Schedule not found in pending:', scheduleId);
      return;
    }

    console.log('✅ Found schedule to approve:', schedule);

    // Add to confirmed schedules
    const confirmedSchedule = {
      ...schedule,
      status: 'confirmed',
      confirmedAt: new Date().toISOString(),
    };

    const updatedSchedules = [...workoutSchedules, confirmedSchedule];
    console.log('💾 Saving to workoutSchedules:', updatedSchedules);
    setWorkoutSchedules(updatedSchedules);
    localStorage.setItem('workoutSchedules', JSON.stringify(updatedSchedules));

    // Remove from pending
    const updatedPending = pendingSchedules.filter(s => s.id !== scheduleId);
    setPendingSchedules(updatedPending);
    localStorage.setItem('pendingSchedules', JSON.stringify(updatedPending));

    console.log('✅ Schedule approved and saved to localStorage');
  };

  const declineSchedule = (scheduleId) => {
    // Remove from pending
    const updatedPending = pendingSchedules.filter(s => s.id !== scheduleId);
    setPendingSchedules(updatedPending);
    localStorage.setItem('pendingSchedules', JSON.stringify(updatedPending));
  };

  const saveWorkoutSchedules = (schedule) => {
    // If schedule is an array, replace all schedules
    // If it's an object, add it to existing schedules
    let updatedSchedules;
    if (Array.isArray(schedule)) {
      updatedSchedules = schedule;
    } else {
      updatedSchedules = [...workoutSchedules, schedule];
    }

    setWorkoutSchedules(updatedSchedules);
    localStorage.setItem('workoutSchedules', JSON.stringify(updatedSchedules));
  };

  const value = {
    user,
    isAuthenticated,
    isPremium,
    matchCount,
    matches,
    workoutSchedules,
    pendingSchedules,
    getWorkoutSchedulesWithRecurring,
    login,
    signup,
    logout,
    completeOnboarding,
    updateProfile,
    addMatch,
    upgradeToPremium,
    saveWorkoutSchedules,
    proposeSchedule,
    approveSchedule,
    declineSchedule,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
