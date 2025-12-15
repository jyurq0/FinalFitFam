import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockChallenges } from '../data/mockData';
import { motion } from 'framer-motion';
import {
  Trophy,
  Users,
  Calendar,
  Award,
  TrendingUp,
  Crown,
  ChevronRight,
} from 'lucide-react';

const Challenges = () => {
  const { isPremium } = useAuth();
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [joinedChallenges, setJoinedChallenges] = useState([]);

  const handleJoinChallenge = (challengeId) => {
    if (joinedChallenges.includes(challengeId)) {
      setJoinedChallenges(joinedChallenges.filter((id) => id !== challengeId));
    } else {
      setJoinedChallenges([...joinedChallenges, challengeId]);
    }
  };

  if (selectedChallenge) {
    const challenge = mockChallenges.find((c) => c.id === selectedChallenge);
    const isJoined = joinedChallenges.includes(challenge.id);

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header Image */}
        <div className="relative h-48 bg-gray-900">
          <img
            src={challenge.image}
            alt={challenge.title}
            className="w-full h-full object-cover mix-blend-overlay"
          />
          <button
            onClick={() => setSelectedChallenge(null)}
            className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
          >
            ← Back
          </button>
        </div>

        <div className="px-6 -mt-8">
          {/* Challenge Card */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center flex-shrink-0">
                <Trophy size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {challenge.title}
                </h1>
                <p className="text-gray-600 mb-4">{challenge.description}</p>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
                    {challenge.category}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      challenge.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {challenge.status === 'active' ? 'Active' : 'Upcoming'}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-200">
              <div className="text-center">
                <Users size={20} className="text-gray-400 mx-auto mb-1" />
                <p className="text-2xl font-bold text-gray-900">
                  {challenge.participants}
                </p>
                <p className="text-xs text-gray-600">Participants</p>
              </div>
              <div className="text-center">
                <Calendar size={20} className="text-gray-400 mx-auto mb-1" />
                <p className="text-2xl font-bold text-gray-900">
                  {challenge.duration}
                </p>
                <p className="text-xs text-gray-600">Duration</p>
              </div>
              <div className="text-center">
                <Award size={20} className="text-gray-400 mx-auto mb-1" />
                <p className="text-lg font-bold text-gray-900">Prize</p>
                <p className="text-xs text-gray-600">Reward</p>
              </div>
            </div>

            {/* Prize */}
            <div className="mt-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Crown size={24} className="text-yellow-600" />
                <div>
                  <p className="text-sm text-gray-600">Grand Prize</p>
                  <p className="font-semibold text-gray-900">{challenge.prize}</p>
                </div>
              </div>
            </div>

            {/* Join Button */}
            <button
              onClick={() => handleJoinChallenge(challenge.id)}
              className={`w-full mt-6 py-4 rounded-xl font-semibold transition-all ${
                isJoined
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-gray-900 text-white hover:bg-gray-800 hover:shadow-lg'
              }`}
            >
              {isJoined ? 'Leave Challenge' : 'Join Challenge'}
            </button>
          </div>

          {/* Leaderboard */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={20} className="text-gray-900" />
              <h2 className="text-xl font-bold text-gray-900">Leaderboard</h2>
            </div>

            <div className="space-y-3">
              {challenge.leaderboard.map((entry) => (
                <div
                  key={entry.rank}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      entry.rank === 1
                        ? 'bg-yellow-400 text-yellow-900'
                        : entry.rank === 2
                        ? 'bg-gray-300 text-gray-700'
                        : entry.rank === 3
                        ? 'bg-orange-400 text-orange-900'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {entry.rank}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{entry.name}</p>
                    <p className="text-sm text-gray-600">
                      {entry.university ||
                        entry.weightLost ||
                        `+${entry.gain} lbs gain`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      {entry.visits || entry.progress || entry.current}
                    </p>
                    <p className="text-xs text-gray-500">
                      {entry.visits
                        ? 'visits'
                        : entry.progress
                        ? 'progress'
                        : 'lbs'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">Challenges</h1>
        <p className="text-sm text-gray-600">
          Compete, improve, and win rewards
        </p>
      </div>

      {/* Joined Challenges */}
      {joinedChallenges.length > 0 && (
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">My Challenges</h2>
            <span className="text-sm text-gray-900 font-semibold">
              {joinedChallenges.length} active
            </span>
          </div>

          <div className="space-y-3">
            {mockChallenges
              .filter((c) => joinedChallenges.includes(c.id))
              .map((challenge) => (
                <motion.div
                  key={challenge.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedChallenge(challenge.id)}
                  className="bg-gray-900 rounded-2xl p-4 cursor-pointer shadow-lg text-white"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg">{challenge.title}</h3>
                    <Trophy size={24} />
                  </div>
                  <p className="text-white/90 text-sm mb-3">
                    {challenge.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
                      {challenge.participants} participants
                    </span>
                    <span className="text-xs font-semibold">View Details →</span>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      )}

      {/* All Challenges */}
      <div className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          All Challenges
        </h2>

        <div className="grid gap-4">
          {mockChallenges.map((challenge, index) => {
            const isJoined = joinedChallenges.includes(challenge.id);

            return (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedChallenge(challenge.id)}
                className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              >
                {/* Challenge Image */}
                <div className="relative h-40">
                  <img
                    src={challenge.image}
                    alt={challenge.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {isJoined && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Joined ✓
                    </div>
                  )}
                </div>

                {/* Challenge Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-gray-900 flex-1 pr-2">
                      {challenge.title}
                    </h3>
                    <ChevronRight size={20} className="text-gray-400 flex-shrink-0" />
                  </div>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {challenge.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users size={14} />
                        <span>{challenge.participants}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{challenge.duration}</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                      {challenge.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Premium CTA */}
      {!isPremium && (
        <div className="mx-6 mb-6 bg-gray-100 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center flex-shrink-0">
              <Crown size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">
                Unlock Premium Challenges
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Join exclusive competitions with bigger prizes and rewards
              </p>
              <button className="btn-primary">Upgrade to Premium</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Challenges;
