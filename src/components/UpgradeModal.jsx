import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Crown, Zap, Heart, Trophy } from 'lucide-react';

const UpgradeModal = ({ isOpen, onClose, onUpgrade, reason = 'general' }) => {
  const reasons = {
    limit_reached: {
      title: "You've reached your free match limit!",
      subtitle: 'Upgrade to Premium to continue matching',
    },
    match_success: {
      title: "It's a Match! 🎉",
      subtitle: 'Upgrade to Premium to unlock messaging',
    },
    message_locked: {
      title: 'Unlock Messaging',
      subtitle: 'Upgrade to chat with your gym partners',
    },
    general: {
      title: 'Upgrade to Premium',
      subtitle: 'Get the most out of FitFam',
    },
  };

  const features = [
    {
      icon: Heart,
      title: 'Unlimited Matches',
      description: 'Match with as many gym partners as you want',
    },
    {
      icon: Zap,
      title: 'Unlimited Messaging',
      description: 'Chat freely with all your matches',
    },
    {
      icon: Trophy,
      title: 'Exclusive Challenges',
      description: 'Join premium-only fitness competitions',
    },
    {
      icon: Crown,
      title: 'Priority Support',
      description: 'Get help whenever you need it',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
            >
              <X size={24} className="text-gray-600" />
            </button>

            {/* Header */}
            <div className="bg-gray-900 p-8 text-center text-white">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full mb-4"
              >
                <Crown size={32} className="text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">
                {reasons[reason]?.title}
              </h2>
              <p className="text-white/90">{reasons[reason]?.subtitle}</p>
            </div>

            {/* Features */}
            <div className="p-6 space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                      <Icon size={20} className="text-gray-900" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                    <Check size={20} className="text-green-500 flex-shrink-0" />
                  </motion.div>
                );
              })}
            </div>

            {/* Pricing */}
            <div className="px-6 pb-6">
              <div className="bg-gray-100 rounded-2xl p-6 mb-4">
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-600 mb-1">Premium Pricing</p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-gray-900">
                      $9.99
                    </span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Cancel anytime • No commitments
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <button
                  onClick={onUpgrade}
                  className="w-full btn-primary text-lg py-4"
                >
                  Upgrade to Premium
                </button>
                <button
                  onClick={onClose}
                  className="w-full text-center text-sm text-gray-600 hover:text-gray-900 py-2"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default UpgradeModal;
