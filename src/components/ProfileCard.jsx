import { motion, useMotionValue, useTransform } from 'framer-motion';
import { MapPin, Dumbbell, Clock, Users, Heart, X } from 'lucide-react';
import { useState } from 'react';

const ProfileCard = ({ profile, onLike, onPass, style }) => {
  const [imageIndex, setImageIndex] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (event, info) => {
    if (Math.abs(info.offset.x) > 100) {
      if (info.offset.x > 0) {
        onLike(profile);
      } else {
        onPass(profile);
      }
    }
  };

  return (
    <motion.div
      style={{
        x,
        rotate,
        opacity,
        ...style,
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute w-full cursor-grab active:cursor-grabbing"
    >
      <div className="card overflow-hidden">
        {/* Profile Image */}
        <div className="relative h-96 bg-gray-200">
          <img
            src={profile.photos[imageIndex]}
            alt={profile.name}
            className="w-full h-full object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Basic Info Overlay */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="text-2xl font-bold mb-1">
              {profile.name}, {profile.age}
            </h3>
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Like/Pass Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: x.get() > 50 ? 1 : 0 }}
            className="absolute top-8 right-8 bg-green-500 text-white px-6 py-3 rounded-full font-bold text-xl rotate-12 border-4 border-white shadow-lg"
          >
            LIKE
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: x.get() < -50 ? 1 : 0 }}
            className="absolute top-8 left-8 bg-red-500 text-white px-6 py-3 rounded-full font-bold text-xl -rotate-12 border-4 border-white shadow-lg"
          >
            PASS
          </motion.div>
        </div>

        {/* Profile Details */}
        <div className="p-6 space-y-4">
          {/* Bio */}
          <div>
            <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-100 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Dumbbell size={16} className="text-gray-700" />
                <span className="text-xs font-medium text-gray-700">
                  Training
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {profile.trainingType}
              </p>
            </div>
            <div className="bg-gray-100 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock size={16} className="text-gray-700" />
                <span className="text-xs font-medium text-gray-700">
                  Workout Time
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-900">
                {profile.workoutTimes[0]}
              </p>
            </div>
          </div>

          {/* Fitness Goals */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Users size={16} className="text-gray-600" />
              Fitness Goals
            </h4>
            <div className="flex flex-wrap gap-2">
              {profile.fitnessGoals.map((goal) => (
                <span
                  key={goal}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {goal}
                </span>
              ))}
            </div>
          </div>

          {/* Gym Info */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-2">
              Gym & Location
            </h4>
            <p className="text-sm text-gray-700">{profile.gym}</p>
            <p className="text-xs text-gray-500 mt-1">
              Prefers training with: {profile.comfortPreference}
            </p>
          </div>

          {/* Lifting Stats */}
          {profile.stats && (
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Current Lifts
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-gray-100 rounded-xl">
                  <p className="text-xs text-gray-600 mb-1">Bench</p>
                  <p className="text-lg font-bold text-gray-900">
                    {profile.stats.bench}
                  </p>
                  <p className="text-xs text-gray-500">lbs</p>
                </div>
                <div className="text-center p-3 bg-gray-100 rounded-xl">
                  <p className="text-xs text-gray-600 mb-1">Squat</p>
                  <p className="text-lg font-bold text-gray-900">
                    {profile.stats.squat}
                  </p>
                  <p className="text-xs text-gray-500">lbs</p>
                </div>
                <div className="text-center p-3 bg-gray-100 rounded-xl">
                  <p className="text-xs text-gray-600 mb-1">Deadlift</p>
                  <p className="text-lg font-bold text-gray-900">
                    {profile.stats.deadlift}
                  </p>
                  <p className="text-xs text-gray-500">lbs</p>
                </div>
              </div>
            </div>
          )}

          {/* Prompts (Hinge-style) */}
          {profile.prompts && (
            <div className="space-y-3">
              {profile.prompts.map((prompt, index) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-xl p-4"
                >
                  <p className="text-xs font-semibold text-gray-700 mb-2">
                    {prompt.question}
                  </p>
                  <p className="text-sm text-gray-900">{prompt.answer}</p>
                </div>
              ))}
            </div>
          )}

          {/* Experience Badge */}
          <div className="flex items-center justify-center gap-2 py-3">
            <span className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold">
              {profile.experience} • {profile.trainingType}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileCard;
