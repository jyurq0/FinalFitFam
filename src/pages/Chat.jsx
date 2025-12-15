import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Users, Send, ArrowLeft, Crown, Calendar, X, Clock, MapPin, Check } from 'lucide-react';
import UpgradeModal from '../components/UpgradeModal';
import PaymentModal from '../components/PaymentModal';

const Chat = () => {
  const { matches, isPremium, upgradeToPremium, proposeSchedule, approveSchedule, declineSchedule, pendingSchedules } = useAuth();
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [upgradeModal, setUpgradeModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [showMatches, setShowMatches] = useState(true);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [scheduleData, setScheduleData] = useState({
    date: '',
    time: '',
    activity: '',
    location: '',
  });

  const handleMatchClick = (match) => {
    if (!isPremium) {
      setUpgradeModal(true);
      return;
    }
    setSelectedMatch(match);
    setShowMatches(false);

    // Load messages from localStorage for this match
    const savedMessages = localStorage.getItem(`chat_${match.id}`);
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      // Load mock initial message
      setMessages([
        {
          id: 1,
          text: `Hey! Excited to find a gym partner!`,
          sender: 'them',
          timestamp: '10:30 AM',
        },
      ]);
    }
  };

  const handleSendMessage = () => {
    if (!message.trim() || !isPremium || !selectedMatch) return;

    const newMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    // Save to localStorage
    localStorage.setItem(`chat_${selectedMatch.id}`, JSON.stringify(updatedMessages));

    setMessage('');
  };

  const handleUpgrade = () => {
    setUpgradeModal(false);
    setPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    upgradeToPremium();
    setPaymentModal(false);
  };

  const handleScheduleMeetup = () => {
    if (!scheduleData.date || !scheduleData.time || !scheduleData.activity || !selectedMatch) return;

    const newSchedule = {
      id: Date.now().toString(),
      type: 'match',
      matchName: selectedMatch.name,
      matchId: selectedMatch.id,
      date: scheduleData.date,
      time: scheduleData.time,
      activity: scheduleData.activity,
      location: scheduleData.location || selectedMatch.gym,
      notes: `Gym meetup with ${selectedMatch.name}`,
    };

    // Propose the schedule (requires approval)
    const proposal = proposeSchedule(newSchedule);

    // Add a message to the chat showing the proposal
    const proposalMessage = {
      id: messages.length + 1,
      type: 'schedule_proposal',
      scheduleId: proposal.id,
      schedule: proposal,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updatedMessages = [...messages, proposalMessage];
    setMessages(updatedMessages);

    // Save to localStorage
    localStorage.setItem(`chat_${selectedMatch.id}`, JSON.stringify(updatedMessages));

    // Auto-confirm after 2 seconds (demo mode)
    setTimeout(() => {
      console.log('🔄 Auto-confirming schedule:', proposal.id);
      approveSchedule(proposal.id);
      console.log('✅ Schedule approved. Check localStorage "workoutSchedules"');

      const confirmationMessage = {
        id: updatedMessages.length + 1,
        text: `Workout confirmed! See you at the gym! 💪`,
        sender: 'system',
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages(prev => {
        const newMessages = [...prev, confirmationMessage];
        // Save to localStorage
        localStorage.setItem(`chat_${selectedMatch.id}`, JSON.stringify(newMessages));
        return newMessages;
      });
    }, 2000);

    setScheduleData({
      date: '',
      time: '',
      activity: '',
      location: '',
    });
    setShowScheduleModal(false);
  };

  const handleApproveSchedule = (scheduleId) => {
    if (!selectedMatch) return;

    approveSchedule(scheduleId);

    // Add confirmation message
    const newMessage = {
      id: messages.length + 1,
      text: `Workout confirmed! See you at the gym! 💪`,
      sender: 'system',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    // Save to localStorage
    localStorage.setItem(`chat_${selectedMatch.id}`, JSON.stringify(updatedMessages));
  };

  const handleDeclineSchedule = (scheduleId) => {
    if (!selectedMatch) return;

    declineSchedule(scheduleId);

    // Add decline message
    const newMessage = {
      id: messages.length + 1,
      text: `Schedule proposal declined`,
      sender: 'system',
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    // Save to localStorage
    localStorage.setItem(`chat_${selectedMatch.id}`, JSON.stringify(updatedMessages));
  };

  // If viewing a conversation
  if (selectedMatch && !showMatches) {
    return (
      <>
        <div className="h-screen flex flex-col bg-white">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedMatch(null);
                  setShowMatches(true);
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <img
                src={selectedMatch.photos[0]}
                alt={selectedMatch.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {selectedMatch.name}
                </h3>
                <p className="text-xs text-gray-500">{selectedMatch.gym}</p>
              </div>
              <button
                onClick={() => setShowScheduleModal(true)}
                className="p-2 bg-blue-100 hover:bg-blue-200 rounded-full transition-colors"
                title="Schedule workout together"
              >
                <Calendar size={20} className="text-blue-600" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => {
              // Schedule proposal message
              if (msg.type === 'schedule_proposal') {
                const isPending = pendingSchedules.some(s => s.id === msg.scheduleId);

                return (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className="max-w-[85%] bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={16} className="text-blue-600" />
                        <span className="text-sm font-semibold text-blue-900">
                          Workout Proposal
                        </span>
                      </div>

                      <div className="space-y-1 mb-3">
                        <p className="font-semibold text-gray-900">{msg.schedule.activity}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Clock size={14} />
                          <span>{new Date(msg.schedule.date).toLocaleDateString()} at {msg.schedule.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <MapPin size={14} />
                          <span>{msg.schedule.location}</span>
                        </div>
                      </div>

                      {msg.sender === 'them' && isPending && (
                        <div className="flex gap-2 pt-2 border-t border-blue-200">
                          <button
                            onClick={() => handleApproveSchedule(msg.scheduleId)}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                          >
                            <Check size={16} />
                            Confirm
                          </button>
                          <button
                            onClick={() => handleDeclineSchedule(msg.scheduleId)}
                            className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
                          >
                            Decline
                          </button>
                        </div>
                      )}

                      {msg.sender === 'me' && isPending && (
                        <p className="text-xs text-blue-700 pt-2 border-t border-blue-200">
                          Waiting for confirmation...
                        </p>
                      )}

                      {!isPending && (
                        <p className="text-xs text-green-700 pt-2 border-t border-blue-200">
                          ✓ Confirmed
                        </p>
                      )}

                      <p className="text-xs text-gray-500 mt-2">{msg.timestamp}</p>
                    </div>
                  </div>
                );
              }

              // Regular message
              return (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'system'
                      ? 'justify-center'
                      : msg.sender === 'me'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  <div
                    className={`${
                      msg.sender === 'system'
                        ? 'bg-green-100 text-green-800 px-4 py-2 rounded-full text-xs font-medium'
                        : `max-w-[75%] ${
                            msg.sender === 'me'
                              ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white'
                              : 'bg-white text-gray-900'
                          } rounded-2xl px-4 py-2 shadow-sm`
                    }`}
                  >
                    <p className={msg.sender === 'system' ? '' : 'text-sm'}>{msg.text}</p>
                    {msg.sender !== 'system' && (
                      <p
                        className={`text-xs mt-1 ${
                          msg.sender === 'me' ? 'text-white/70' : 'text-gray-500'
                        }`}
                      >
                        {msg.timestamp}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:border-purple-600 transition-colors"
              />
              <button
                onClick={handleSendMessage}
                className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center hover:shadow-lg transition-shadow"
              >
                <Send size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        <UpgradeModal
          isOpen={upgradeModal}
          onClose={() => setUpgradeModal(false)}
          onUpgrade={handleUpgrade}
          reason="message_locked"
        />

        {/* Schedule Meetup Modal */}
        <AnimatePresence>
          {showScheduleModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowScheduleModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Calendar className="text-blue-600" size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Schedule Workout Together
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowScheduleModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      value={scheduleData.date}
                      onChange={(e) => setScheduleData(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      value={scheduleData.time}
                      onChange={(e) => setScheduleData(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Workout Activity *
                    </label>
                    <input
                      type="text"
                      value={scheduleData.activity}
                      onChange={(e) => setScheduleData(prev => ({ ...prev, activity: e.target.value }))}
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
                      value={scheduleData.location}
                      onChange={(e) => setScheduleData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder={selectedMatch.gym}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Defaults to {selectedMatch.gym}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowScheduleModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleScheduleMeetup}
                    disabled={!scheduleData.date || !scheduleData.time || !scheduleData.activity}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Schedule
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  // Matches view
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
              <p className="text-sm text-gray-600">
                {matches.length} {matches.length === 1 ? 'match' : 'matches'}
              </p>
            </div>
            {!isPremium && (
              <button
                onClick={() => setUpgradeModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full text-sm font-semibold hover:shadow-lg transition-shadow"
              >
                <Crown size={16} />
                Upgrade
              </button>
            )}
          </div>
        </div>

        {/* Matches List */}
        <div className="p-4">
          {matches.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-gray-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                No matches yet
              </h2>
              <p className="text-gray-600 mb-6">
                Start swiping to find your gym partners!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {matches.map((match) => (
                <motion.div
                  key={match.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => handleMatchClick(match)}
                  className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  {/* Lock Overlay for Free Users */}
                  {!isPremium && (
                    <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-10">
                      <div className="text-center">
                        <Lock size={24} className="text-purple-600 mx-auto mb-2" />
                        <p className="text-sm font-semibold text-gray-900">
                          Upgrade to message
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={match.photos[0]}
                        alt={match.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      {isPremium && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {match.name}, {match.age}
                        </h3>
                        {isPremium && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {match.gym}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        {match.fitnessGoals.slice(0, 2).map((goal) => (
                          <span
                            key={goal}
                            className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full"
                          >
                            {goal}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isPremium && (
                      <div className="text-right">
                        <p className="text-xs text-gray-500">
                          {new Date(match.matchedAt).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Free User Info */}
          {!isPremium && matches.length > 0 && (
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lock size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Unlock unlimited messaging
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Upgrade to Premium to chat with all your matches and find the
                    perfect gym partner!
                  </p>
                  <button
                    onClick={() => setUpgradeModal(true)}
                    className="btn-primary"
                  >
                    Upgrade Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <UpgradeModal
        isOpen={upgradeModal}
        onClose={() => setUpgradeModal(false)}
        onUpgrade={handleUpgrade}
        reason="message_locked"
      />

      <PaymentModal
        isOpen={paymentModal}
        onClose={() => setPaymentModal(false)}
        onSuccess={handlePaymentSuccess}
      />
    </>
  );
};

export default Chat;
