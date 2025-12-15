import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Star, ChevronRight, ChevronLeft } from 'lucide-react';

const FeedbackPopup = ({ isOpen, onClose }) => {
  const [step, setStep] = useState('consent'); // consent, page1, page2, page3, success
  const [formData, setFormData] = useState({
    // Page 1
    overallRating: 0,
    experienceDescriptions: [],
    easeOfUse: '',
    // Page 2
    featuresUsed: [],
    needsImprovement: '',
    motivation: '',
    // Page 3
    safety: '',
    safetyDetails: '',
    improvement: '',
    recommend: '',
    followUp: false,
    email: '',
  });

  const handleReset = () => {
    setStep('consent');
    setFormData({
      overallRating: 0,
      experienceDescriptions: [],
      easeOfUse: '',
      featuresUsed: [],
      needsImprovement: '',
      motivation: '',
      safety: '',
      safetyDetails: '',
      improvement: '',
      recommend: '',
      followUp: false,
      email: '',
    });
  };

  const handleClose = () => {
    onClose();
    setTimeout(handleReset, 300);
  };

  const handleDecline = () => {
    console.log('User declined feedback');
    handleClose();
  };

  const handleAccept = () => {
    setStep('page1');
  };

  const toggleArrayItem = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : prev[field].length < 2 || field === 'featuresUsed'
          ? [...prev[field], value]
          : prev[field]
    }));
  };

  const handleSubmit = () => {
    console.log('Feedback submitted:', formData);
    setStep('success');
    setTimeout(() => {
      handleClose();
    }, 2500);
  };

  const experienceOptions = [
    { emoji: '💪', label: 'Found a good workout partner' },
    { emoji: '🤝', label: 'Met someone new' },
    { emoji: '😐', label: 'It was okay' },
    { emoji: '😕', label: "Didn't find a match" },
    { emoji: '🚫', label: 'Had an issue' },
  ];

  const easeOptions = ['Very easy', 'Easy', 'Neutral', 'Hard', 'Very hard'];

  const featureOptions = [
    'Matching / discovery',
    'Chat & messaging',
    'Scheduling workouts',
    'Gym location features',
    'Profile setup',
  ];

  const improvementOptions = [
    'Matching accuracy (goals, level, schedule)',
    'Messaging & responses',
    'Finding people at the same gym',
    'Safety & comfort',
    'App performance / bugs',
  ];

  const motivationOptions = [
    'Yes, a lot',
    'A little',
    'No change',
    'Made it worse',
  ];

  const safetyOptions = ['Yes', 'Mostly', 'Not really', 'No'];

  const recommendOptions = [
    'Definitely',
    'Probably',
    'Not sure',
    'Probably not',
    'Definitely not',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto relative"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="sticky top-4 float-right mr-4 mt-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-6">
              {/* Consent Step */}
              {step === 'consent' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <MessageSquare className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        Help us improve FitFam
                      </h2>
                      <p className="text-sm text-gray-500">
                        Your feedback matters
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <p className="text-gray-700">
                      Would you like to share your thoughts about your experience with FitFam?
                    </p>
                    <p className="text-sm text-gray-500">
                      It will only take 2-3 minutes and help us make the app better for everyone.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleDecline}
                      className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                      Not now
                    </button>
                    <button
                      onClick={handleAccept}
                      className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Sure, let's go!
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Page 1: Overall Experience */}
              {step === 'page1' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Overall Experience
                    </h3>
                    <p className="text-sm text-gray-500">Page 1 of 3</p>
                  </div>

                  {/* Question 1: Star Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      1. How was your overall experience?
                    </label>
                    <div className="flex gap-2 justify-center py-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, overallRating: star }))}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={36}
                            className={
                              star <= formData.overallRating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }
                          />
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Very Bad</span>
                      <span>Excellent</span>
                    </div>
                  </div>

                  {/* Question 2: Experience Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      2. What best describes your experience today?
                      <span className="text-gray-500 font-normal ml-1">(Select up to 2)</span>
                    </label>
                    <div className="space-y-2">
                      {experienceOptions.map((option) => (
                        <button
                          key={option.label}
                          type="button"
                          onClick={() => toggleArrayItem('experienceDescriptions', option.label)}
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left flex items-center gap-3 ${
                            formData.experienceDescriptions.includes(option.label)
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-2xl">{option.emoji}</span>
                          <span className="text-sm">{option.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question 3: Ease of Use */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      3. How easy was the app to use?
                    </label>
                    <div className="space-y-2">
                      {easeOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, easeOfUse: option }))}
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                            formData.easeOfUse === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-sm">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <button
                    onClick={() => setStep('page2')}
                    disabled={!formData.overallRating || formData.experienceDescriptions.length === 0 || !formData.easeOfUse}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Next <ChevronRight size={20} />
                  </button>
                </motion.div>
              )}

              {/* Page 2: Features & Gym Fit */}
              {step === 'page2' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Features & Gym Fit
                    </h3>
                    <p className="text-sm text-gray-500">Page 2 of 3</p>
                  </div>

                  {/* Question 4: Features Used */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      4. What parts of the app did you use?
                      <span className="text-gray-500 font-normal ml-1">(Check all that apply)</span>
                    </label>
                    <div className="space-y-2">
                      {featureOptions.map((option) => (
                        <label
                          key={option}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all cursor-pointer ${
                            formData.featuresUsed.includes(option)
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.featuresUsed.includes(option)}
                            onChange={() => toggleArrayItem('featuresUsed', option)}
                            className="w-4 h-4 text-blue-600 rounded"
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Question 5: Needs Improvement */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      5. What needs improvement the most?
                      <span className="text-gray-500 font-normal ml-1">(Pick one)</span>
                    </label>
                    <div className="space-y-2">
                      {improvementOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, needsImprovement: option }))}
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                            formData.needsImprovement === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-sm">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question 6: Motivation */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      6. Did this app help you feel more motivated to work out?
                    </label>
                    <div className="space-y-2">
                      {motivationOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, motivation: option }))}
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                            formData.motivation === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-sm">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('page1')}
                      className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      <ChevronLeft size={20} /> Back
                    </button>
                    <button
                      onClick={() => setStep('page3')}
                      disabled={formData.featuresUsed.length === 0 || !formData.needsImprovement || !formData.motivation}
                      className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      Next <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Page 3: Community, Safety & Ideas */}
              {step === 'page3' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Community, Safety & Ideas
                    </h3>
                    <p className="text-sm text-gray-500">Page 3 of 3</p>
                  </div>

                  {/* Question 7: Safety */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      7. Did you feel comfortable and safe using the app?
                    </label>
                    <div className="space-y-2">
                      {safetyOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, safety: option }))}
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                            formData.safety === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-sm">{option}</span>
                        </button>
                      ))}
                    </div>
                    {(formData.safety === 'No' || formData.safety === 'Not really') && (
                      <textarea
                        value={formData.safetyDetails}
                        onChange={(e) => setFormData(prev => ({ ...prev, safetyDetails: e.target.value }))}
                        placeholder="Please tell us more (optional)"
                        className="w-full mt-3 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows="3"
                      />
                    )}
                  </div>

                  {/* Question 8: Improvement Ideas */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      8. What's one thing we could do to improve your gym experience?
                      <span className="text-gray-500 font-normal ml-1">(Optional)</span>
                    </label>
                    <textarea
                      value={formData.improvement}
                      onChange={(e) => setFormData(prev => ({ ...prev, improvement: e.target.value }))}
                      placeholder="Share your ideas..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows="3"
                    />
                  </div>

                  {/* Question 9: Recommendation */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      9. Would you recommend this app to other gym users?
                    </label>
                    <div className="space-y-2">
                      {recommendOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, recommend: option }))}
                          className={`w-full px-4 py-3 rounded-lg border-2 transition-all text-left ${
                            formData.recommend === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-sm">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional: Follow-up */}
                  <div className="pt-4 border-t border-gray-200">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.followUp}
                        onChange={(e) => setFormData(prev => ({ ...prev, followUp: e.target.checked }))}
                        className="w-4 h-4 text-blue-600 rounded mt-1"
                      />
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900">
                          Can we follow up with you?
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          We'd love to hear more about your experience
                        </p>
                      </div>
                    </label>
                    {formData.followUp && (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="your.email@example.com"
                        className="w-full mt-3 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    )}
                  </div>

                  {/* Navigation */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('page2')}
                      className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2"
                    >
                      <ChevronLeft size={20} /> Back
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={!formData.safety || !formData.recommend}
                      className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      Submit Feedback
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Success Step */}
              {step === 'success' && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Thank you!
                  </h3>
                  <p className="text-gray-600">
                    Your feedback helps us make FitFam better for everyone
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FeedbackPopup;
