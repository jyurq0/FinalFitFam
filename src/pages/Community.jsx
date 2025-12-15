import { useState } from 'react';
import { mockCommunityPosts, mockPlaylists } from '../data/mockData';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Music, Download, Send } from 'lucide-react';

const Community = () => {
  const [posts] = useState(mockCommunityPosts);
  const [playlists] = useState(mockPlaylists);
  const [workoutTip, setWorkoutTip] = useState('');

  const handleShareTip = () => {
    if (workoutTip.trim()) {
      alert(`Tip shared: ${workoutTip}`);
      setWorkoutTip('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-900">Community</h1>
        <p className="text-sm text-gray-600">
          Tips, motivation, and fitness content
        </p>
      </div>

      {/* Share Your Tip Section */}
      <div className="p-6 bg-white border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          Share Your Workout Tip
        </h2>
        <div className="flex gap-3">
          <input
            type="text"
            value={workoutTip}
            onChange={(e) => setWorkoutTip(e.target.value)}
            placeholder="Share your best fitness advice..."
            className="input-field flex-1"
            maxLength={200}
          />
          <button
            onClick={handleShareTip}
            disabled={!workoutTip.trim()}
            className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={16} />
            Share
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {workoutTip.length}/200 characters
        </p>
      </div>

      {/* Community Feed */}
      <div className="p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">
          Community Feed
        </h2>

        <div className="space-y-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              {/* Post Header */}
              <div className="p-4 flex items-center gap-3">
                <img
                  src={post.user.avatar}
                  alt={post.user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{post.user.name}</h3>
                  <p className="text-sm text-gray-500">{post.timestamp}</p>
                </div>
              </div>

              {/* Post Content */}
              <div className="px-4 pb-3">
                <p className="text-gray-800 leading-relaxed">{post.content}</p>
              </div>

              {/* Post Media */}
              {post.media && (
                <div className="relative">
                  <img
                    src={post.media}
                    alt="Post content"
                    className="w-full h-80 object-cover"
                  />
                  {post.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl">
                        <div className="w-0 h-0 border-l-8 border-l-gray-900 border-y-6 border-y-transparent ml-1" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Post Actions */}
              <div className="px-4 py-3 border-t border-gray-200 flex items-center gap-6">
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                  <Heart size={20} />
                  <span className="text-sm font-semibold">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                  <MessageCircle size={20} />
                  <span className="text-sm font-semibold">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors ml-auto">
                  <Share2 size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Playlists Section */}
      <div className="p-6 bg-white mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900">
            Featured Playlists
          </h2>
          <Music size={24} className="text-gray-900" />
        </div>

        <div className="grid gap-4">
          {playlists.map((playlist, index) => (
            <motion.div
              key={playlist.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-50 rounded-xl p-4 flex items-center gap-4 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <img
                src={playlist.cover}
                alt={playlist.title}
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{playlist.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{playlist.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>{playlist.songs} songs</span>
                  <span>•</span>
                  <span>{playlist.creator}</span>
                </div>
              </div>
              <button className="px-4 py-2 bg-gray-900 text-white rounded-full text-xs font-semibold hover:bg-gray-800 hover:shadow-lg transition-all flex items-center gap-2">
                <Download size={14} />
                Save
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
