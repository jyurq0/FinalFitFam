import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MessageSquare,
  Star,
  Send,
  CheckCircle,
  Lightbulb,
  Bug,
  Heart,
} from 'lucide-react';

const Feedback = () => {
  const navigate = useNavigate();
  const [feedbackType, setFeedbackType] = useState('general');
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const feedbackTypes = [
    {
      id: 'general',
      label: 'General Feedback',
      icon: MessageSquare,
      color: 'bg-gray-100 text-gray-900',
    },
    {
      id: 'feature',
      label: 'Feature Request',
      icon: Lightbulb,
      color: 'bg-gray-100 text-gray-900',
    },
    {
      id: 'bug',
      label: 'Report Bug',
      icon: Bug,
      color: 'bg-gray-100 text-gray-900',
    },
    {
      id: 'love',
      label: 'What I Love',
      icon: Heart,
      color: 'bg-gray-100 text-gray-900',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    // Simulate submission
    console.log({
      type: feedbackType,
      rating,
      feedback,
      timestamp: new Date().toISOString(),
    });

    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setFeedback('');
      setRating(0);
      setFeedbackType('general');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={24} className="text-gray-900" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Feedback</h1>
            <p className="text-sm text-gray-600">
              Help us improve your experience
            </p>
          </div>
        </div>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-center min-h-[60vh]"
        >
          <div className="text-center p-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <CheckCircle size={40} className="text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Thank You!
            </h2>
            <p className="text-gray-600">
              Your feedback helps us make FitFam better for everyone
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="p-6 max-w-2xl mx-auto">
          {/* Rating Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6 mb-6"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              How would you rate your experience?
            </h2>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                  key={star}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setRating(star)}
                  className="p-2 transition-colors"
                >
                  <Star
                    size={40}
                    className={
                      star <= rating
                        ? 'fill-gray-900 text-gray-900'
                        : 'text-gray-300'
                    }
                  />
                </motion.button>
              ))}
            </div>
            {rating > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-sm text-gray-600 mt-3"
              >
                {rating === 5
                  ? 'Amazing! We love to hear it!'
                  : rating === 4
                  ? 'Great! Tell us more'
                  : rating === 3
                  ? 'Good! How can we improve?'
                  : rating === 2
                  ? 'We can do better. Tell us how'
                  : 'We want to improve. Please share your thoughts'}
              </motion.p>
            )}
          </motion.div>

          {/* Feedback Type */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm p-6 mb-6"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              What type of feedback?
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {feedbackTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setFeedbackType(type.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      feedbackType === type.id
                        ? 'border-gray-900 bg-gray-100'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <Icon
                      size={24}
                      className={`mx-auto mb-2 ${
                        feedbackType === type.id
                          ? 'text-gray-900'
                          : 'text-gray-600'
                      }`}
                    />
                    <p
                      className={`text-sm font-semibold ${
                        feedbackType === type.id
                          ? 'text-gray-900'
                          : 'text-gray-700'
                      }`}
                    >
                      {type.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Feedback Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm p-6 mb-6"
          >
            <form onSubmit={handleSubmit}>
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Tell us more
              </h2>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder={
                  feedbackType === 'feature'
                    ? 'Describe the feature you would like to see...'
                    : feedbackType === 'bug'
                    ? 'Describe the issue you encountered...'
                    : feedbackType === 'love'
                    ? 'What do you love about FitFam?'
                    : 'Share your thoughts and suggestions...'
                }
                className="input-field resize-none min-h-[200px]"
                required
              />
              <p className="text-xs text-gray-500 mt-2">
                {feedback.length}/500 characters
              </p>

              <button
                type="submit"
                disabled={!feedback.trim()}
                className="w-full btn-primary mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
                Submit Feedback
              </button>
            </form>
          </motion.div>

          {/* Additional Info */}
          <div className="bg-gray-100 rounded-2xl p-6 text-center">
            <MessageSquare size={32} className="text-gray-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">
              Your Voice Matters
            </h3>
            <p className="text-sm text-gray-600">
              We read every piece of feedback and use it to improve FitFam. Thank
              you for helping us build a better community!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feedback;
