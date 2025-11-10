'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface UserInfo {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get user info from cookie
    try {
      const userCookie = document.cookie
        .split('; ')
        .find((row) => row.startsWith('user_info='));

      if (userCookie) {
        const userJson = userCookie.split('=')[1];
        const decoded = JSON.parse(decodeURIComponent(userJson));
        console.log('User info from cookie:', decoded);
        setUserInfo(decoded);
      } else {
        setError('No user information found. Please log in again.');
        setTimeout(() => router.push('/login'), 2000);
      }
    } catch (err) {
      setError('Failed to load user information');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    // Clear cookies
    document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    document.cookie = 'user_info=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    router.push('/');
  };

  if (loading) {
    return (
      <main className="relative min-h-screen flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-75"
          style={{ backgroundImage: "url('/rift-bg.jpg')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />
        <div className="relative z-10 text-white">
          <p className="text-xl">Loading your dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-black text-white">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center brightness-50"
        style={{ backgroundImage: "url('/rift-bg.jpg')" }}
        aria-hidden="true"
      />

      {/* Overlay */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-emerald-500/30 bg-black/40 backdrop-blur-md sticky top-0">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-emerald-400 mb-1">
                  Dashboard
                </h1>
                <p className="text-gray-400">Welcome back, {userInfo?.gameName}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-6 py-12">
          {error ? (
            <div className="bg-red-500/20 border border-red-500 rounded-lg p-6 mb-8">
              <p className="text-red-200">{error}</p>
            </div>
          ) : userInfo ? (
            <div className="space-y-8">
              {/* Welcome Section */}
              <div className="bg-gradient-to-r from-emerald-900/40 to-emerald-800/20 border border-emerald-500/40 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-emerald-400 mb-4">
                  🎮 Ready for Analysis?
                </h2>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  Get a comprehensive AI-powered analysis of your League of Legends playstyle, 
                  strengths, weaknesses, and personalized coaching tips. 
                </p>
                <Link
                  href="/analyze"
                  className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition text-lg"
                >
                  View My Analysis →
                </Link>
              </div>

              {/* Quick Stats Section */}
              <div className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-emerald-400 mb-6">📊 Account Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/10 p-6 rounded-lg">
                    <p className="text-gray-300 text-sm mb-2 uppercase tracking-wide">Summoner Name</p>
                    <p className="text-2xl font-bold text-emerald-200">
                      {userInfo.gameName}#{userInfo.tagLine}
                    </p>
                  </div>

                  <div className="bg-white/10 p-6 rounded-lg">
                    <p className="text-gray-300 text-sm mb-2 uppercase tracking-wide">Account Status</p>
                    <p className="text-2xl font-bold text-green-400">✓ Verified</p>
                  </div>
                </div>
              </div>

              {/* Features Section */}
              <div className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-emerald-400 mb-6">✨ Analysis Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/10 border border-blue-500/30 rounded-lg p-6">
                    <p className="text-blue-400 font-semibold text-lg mb-2">📈 Performance Metrics</p>
                    <p className="text-gray-300">Win rate, match count, and main champions analysis</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/10 border border-purple-500/30 rounded-lg p-6">
                    <p className="text-purple-400 font-semibold text-lg mb-2">👤 Personality Profile</p>
                    <p className="text-gray-300">Understand your playstyle and player archetypes</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-900/30 to-green-800/10 border border-green-500/30 rounded-lg p-6">
                    <p className="text-green-400 font-semibold text-lg mb-2">💪 Strengths & Weaknesses</p>
                    <p className="text-gray-300">Identify your key strengths and areas for improvement</p>
                  </div>

                  <div className="bg-gradient-to-br from-yellow-900/30 to-yellow-800/10 border border-yellow-500/30 rounded-lg p-6">
                    <p className="text-yellow-400 font-semibold text-lg mb-2">💡 AI Coaching Tips</p>
                    <p className="text-gray-300">Personalized actionable advice to improve your gameplay</p>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center py-8">
                <p className="text-gray-400 mb-6">
                  Ready to discover your League of Legends potential?
                </p>
                <Link
                  href="/analyze"
                  className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition text-lg"
                >
                  Get Your Full Analysis Now
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
