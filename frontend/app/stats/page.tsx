'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface UserInfo {
  puuid: string;
  gameName: string;
  tagLine: string;
}

interface StatsSummary {
  most_played_champion: string;
  total_matches: number;
  win_rate: string;
}

export default function StatsPage() {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [stats, setStats] = useState<StatsSummary | null>(null);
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

  useEffect(() => {
    // Fetch stats data
    const fetchStats = async () => {
      if (!userInfo) return;
      
      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ puuid: userInfo.puuid }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }

        const data = await response.json();
        setStats(data.stats_summary);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError('Failed to load stats data');
      }
    };

    if (userInfo && !stats) {
      fetchStats();
    }
  }, [userInfo, stats]);

  const handleLogout = () => {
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
          <p className="text-xl">Loading statistics...</p>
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
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold text-emerald-400 mb-2">
                  📊 Statistics
                </h1>
                <p className="text-gray-400">{userInfo?.gameName}#{userInfo?.tagLine}</p>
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
          ) : stats ? (
            <div className="space-y-8">
              {/* Key Statistics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Win Rate Card */}
                <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-500/30 rounded-lg p-8">
                  <p className="text-blue-300 text-sm font-semibold mb-4 uppercase tracking-wide">Win Rate</p>
                  <p className="text-6xl font-bold text-blue-200 mb-2">{stats.win_rate}%</p>
                  <div className="w-full bg-blue-900/50 rounded-full h-2 mt-4">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${parseFloat(stats.win_rate)}%` }}
                    />
                  </div>
                  <p className="text-gray-400 text-xs mt-4">Overall performance ratio</p>
                </div>

                {/* Total Matches Card */}
                <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 border border-purple-500/30 rounded-lg p-8">
                  <p className="text-purple-300 text-sm font-semibold mb-4 uppercase tracking-wide">Total Matches</p>
                  <p className="text-6xl font-bold text-purple-200 mb-2">{stats.total_matches}</p>
                  <p className="text-gray-400 text-xs mt-4">Games analyzed in this session</p>
                </div>

                {/* Main Champion Card */}
                <div className="bg-gradient-to-br from-yellow-900/40 to-yellow-800/20 border border-yellow-500/30 rounded-lg p-8">
                  <p className="text-yellow-300 text-sm font-semibold mb-4 uppercase tracking-wide">Main Champion</p>
                  <p className="text-3xl font-bold text-yellow-200">{stats.most_played_champion}</p>
                  <p className="text-gray-400 text-xs mt-4">Most played character</p>
                </div>
              </div>

              {/* Detailed Stats Section */}
              <div className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-emerald-400 mb-8">📈 Performance Breakdown</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Win Rate Analysis */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-200">Win Rate Analysis</h3>
                    <div className="bg-black/30 rounded-lg p-6">
                      <div className="flex justify-between mb-4">
                        <span className="text-gray-400">Current Win Rate</span>
                        <span className="text-emerald-400 font-bold">{stats.win_rate}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-3 rounded-full"
                          style={{ width: `${parseFloat(stats.win_rate)}%` }}
                        />
                      </div>
                      <p className="text-gray-400 text-sm mt-4">
                        {parseFloat(stats.win_rate) >= 50
                          ? '✓ Above average performance. Keep up the momentum!'
                          : 'Focus on improving consistency to boost your win rate.'}
                      </p>
                    </div>
                  </div>

                  {/* Match Count Analysis */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-200">Match Volume</h3>
                    <div className="bg-black/30 rounded-lg p-6">
                      <div className="flex justify-between mb-4">
                        <span className="text-gray-400">Total Matches</span>
                        <span className="text-purple-400 font-bold">{stats.total_matches}</span>
                      </div>
                      <div className="space-y-3 mt-4">
                        <p className="text-gray-400 text-sm">
                          📊 Sample size: {stats.total_matches} matches
                        </p>
                        <p className="text-gray-400 text-sm">
                          🏆 {stats.total_matches > 20 ? 'Large sample size for reliable data' : 'Continue playing to get more accurate statistics'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-4 justify-center pt-8">
                <Link
                  href="/analyze"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  View Full Analysis
                </Link>
                <Link
                  href="/dashboard"
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Back to Dashboard
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">No statistics available</p>
              <Link
                href="/dashboard"
                className="mt-4 inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Back to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
