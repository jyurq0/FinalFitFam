import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    height: '',
    weight: '',
    age: '',
    fitnessGoals: [],
    workoutTimes: [],
    gym: '',
    location: '',
    comfortPreference: 'All',
    bench: '',
    squat: '',
    deadlift: '',
    experience: '',
    trainingType: '',
    bio: '',
    photo: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=500&fit=crop',
  });

  const { completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const totalSteps = 5;

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      completeOnboarding(formData);
      navigate('/feed');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const [direction, setDirection] = useState(0);

  const goToNext = () => {
    setDirection(1);
    handleNext();
  };

  const goBack = () => {
    setDirection(-1);
    handleBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-purple-600">
              {Math.round((step / totalSteps) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              className="h-full bg-gradient-to-r from-purple-600 to-pink-500"
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 min-h-[500px] flex flex-col">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Let's get started!
                    </h2>
                    <p className="text-gray-600">Tell us about yourself</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="input-field"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="input-field"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Age
                      </label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => updateField('age', e.target.value)}
                        className="input-field"
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Height (ft)
                      </label>
                      <input
                        type="text"
                        value={formData.height}
                        onChange={(e) => updateField('height', e.target.value)}
                        className="input-field"
                        placeholder="5'10"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Weight (lbs)
                      </label>
                      <input
                        type="number"
                        value={formData.weight}
                        onChange={(e) => updateField('weight', e.target.value)}
                        className="input-field"
                        placeholder="170"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Your fitness goals
                    </h2>
                    <p className="text-gray-600">Select all that apply</p>
                  </div>

                  <div className="space-y-3">
                    {[
                      'Build Muscle',
                      'Lose Weight',
                      'Improve Endurance',
                      'Increase Strength',
                      'Stay Active',
                      'Improve Flexibility',
                    ].map((goal) => (
                      <button
                        key={goal}
                        onClick={() => toggleArrayField('fitnessGoals', goal)}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between ${
                          formData.fitnessGoals.includes(goal)
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <span className="font-medium text-gray-900">{goal}</span>
                        {formData.fitnessGoals.includes(goal) && (
                          <Check size={20} className="text-purple-600" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Workout preferences
                    </h2>
                    <p className="text-gray-600">When and where do you train?</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Workout Times
                    </label>
                    <div className="space-y-2">
                      {[
                        'Morning (6-9am)',
                        'Afternoon (12-3pm)',
                        'Evening (5-8pm)',
                        'Night (8pm+)',
                      ].map((time) => (
                        <button
                          key={time}
                          onClick={() => toggleArrayField('workoutTimes', time)}
                          className={`w-full p-3 rounded-xl border-2 transition-all text-left flex items-center justify-between ${
                            formData.workoutTimes.includes(time)
                              ? 'border-purple-600 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300'
                          }`}
                        >
                          <span className="text-sm font-medium text-gray-900">
                            {time}
                          </span>
                          {formData.workoutTimes.includes(time) && (
                            <Check size={18} className="text-purple-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gym Name
                    </label>
                    <input
                      type="text"
                      value={formData.gym}
                      onChange={(e) => updateField('gym', e.target.value)}
                      className="input-field"
                      placeholder="Gold's Gym"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      className="input-field"
                      placeholder="Brooklyn, NY"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Workout Partner Preference
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Males', 'Females', 'All'].map((pref) => (
                        <button
                          key={pref}
                          onClick={() => updateField('comfortPreference', pref)}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            formData.comfortPreference === pref
                              ? 'border-purple-600 bg-purple-50 text-purple-600'
                              : 'border-gray-200 hover:border-purple-300 text-gray-700'
                          }`}
                        >
                          <span className="text-sm font-medium">{pref}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Training stats
                    </h2>
                    <p className="text-gray-600">Help us match you better</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Lifts (lbs) - Optional
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Bench
                        </label>
                        <input
                          type="number"
                          value={formData.bench}
                          onChange={(e) => updateField('bench', e.target.value)}
                          className="input-field"
                          placeholder="225"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Squat
                        </label>
                        <input
                          type="number"
                          value={formData.squat}
                          onChange={(e) => updateField('squat', e.target.value)}
                          className="input-field"
                          placeholder="315"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-600 mb-1">
                          Deadlift
                        </label>
                        <input
                          type="number"
                          value={formData.deadlift}
                          onChange={(e) =>
                            updateField('deadlift', e.target.value)
                          }
                          className="input-field"
                          placeholder="405"
                        />
                      </div>
                    </div>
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
                            formData.experience === level
                              ? 'border-purple-600 bg-purple-50 text-purple-600'
                              : 'border-gray-200 hover:border-purple-300 text-gray-700'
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
                    <div className="space-y-2">
                      {[
                        'Powerlifting',
                        'Bodybuilding',
                        'CrossFit',
                        'Hybrid Training',
                        'Calisthenics',
                      ].map((type) => (
                        <button
                          key={type}
                          onClick={() => updateField('trainingType', type)}
                          className={`w-full p-3 rounded-xl border-2 transition-all text-left ${
                            formData.trainingType === type
                              ? 'border-purple-600 bg-purple-50 text-purple-600'
                              : 'border-gray-200 hover:border-purple-300 text-gray-700'
                          }`}
                        >
                          <span className="text-sm font-medium">{type}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Final touches
                    </h2>
                    <p className="text-gray-600">
                      Tell others about your fitness journey
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => updateField('bio', e.target.value)}
                      className="input-field resize-none"
                      rows={4}
                      placeholder="Tell potential gym partners about yourself, your fitness goals, and what you're looking for..."
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.bio.length}/200 characters
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      You're all set! 🎉
                    </h3>
                    <p className="text-sm text-gray-600">
                      Start swiping to find your perfect gym partner and join
                      challenges to stay motivated.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
            {step > 1 && (
              <button
                onClick={goBack}
                className="btn-secondary flex items-center gap-2"
              >
                <ArrowLeft size={20} />
                Back
              </button>
            )}
            <button
              onClick={goToNext}
              className="flex-1 btn-primary flex items-center justify-center gap-2 group"
            >
              <span>{step === totalSteps ? 'Get Started' : 'Continue'}</span>
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
