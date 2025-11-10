'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface UserInfo {
  puuid: string;
  gameName: string;
  tagLine: string;
}

interface RecapData {
  personality_profile: string;
  strengths: string[];
  weaknesses: string[];
  playstyle_summary: string;
  actionable_tip: string;
  fun_highlight: string;
}

interface StatsSummary {
  most_played_champion: string;
  total_matches: number;
  win_rate: string;
}

interface AnalysisResponse {
  recap: RecapData;
  stats_summary: StatsSummary;
}

export default function AnalyzePage() {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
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
    // Fetch analysis data
    const fetchAnalysis = async () => {
      if (!userInfo) return;
      
      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ puuid: userInfo.puuid }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch analysis');
        }

        const data = await response.json();
        
        // Parse the recap string if it's a string
        let parsedRecap = data.recap;
        if (typeof data.recap === 'string') {
          parsedRecap = JSON.parse(data.recap);
        }

        setAnalysis({
          recap: parsedRecap,
          stats_summary: data.stats_summary,
        });
      } catch (err) {
        console.error('Error fetching analysis:', err);
        setError('Failed to load analysis data');
      }
    };

    if (userInfo && !analysis) {
      fetchAnalysis();
    }
  }, [userInfo, analysis]);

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
          <p className="text-xl">Loading analysis...</p>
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
        <div className="border-b border-emerald-500/30 bg-black/40 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold text-emerald-400 mb-2">
                  {userInfo?.gameName}#{userInfo?.tagLine}
                </h1>
                <p className="text-gray-400">Player Analysis Report</p>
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
          ) : analysis ? (
            <div className="space-y-8">
              {/* Stats Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {/* Win Rate Card */}
                <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-500/30 rounded-lg p-6 hover:border-blue-400/50 transition">
                  <p className="text-blue-300 text-sm font-semibold mb-2 uppercase tracking-wide">Win Rate</p>
                  <p className="text-4xl font-bold text-blue-200 mb-2">{analysis.stats_summary.win_rate}%</p>
                  <p className="text-gray-400 text-xs">Overall performance</p>
                </div>

                {/* Total Matches Card */}
                <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 border border-purple-500/30 rounded-lg p-6 hover:border-purple-400/50 transition">
                  <p className="text-purple-300 text-sm font-semibold mb-2 uppercase tracking-wide">Total Matches</p>
                  <p className="text-4xl font-bold text-purple-200 mb-2">{analysis.stats_summary.total_matches}</p>
                  <p className="text-gray-400 text-xs">Games analyzed</p>
                </div>

                {/* Main Champion Card */}
                <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 border border-emerald-500/30 rounded-lg p-6 hover:border-emerald-400/50 transition">
                  <p className="text-emerald-300 text-sm font-semibold mb-2 uppercase tracking-wide">Main Champion</p>
                  <p className="text-4xl font-bold text-emerald-200 mb-2">{analysis.stats_summary.most_played_champion}</p>
                  <p className="text-gray-400 text-xs">Most played</p>
                </div>
              </div>

              {/* Personality Profile */}
              <div className="bg-white/5 border border-emerald-500/30 rounded-lg p-8">
                <h2 className="text-2xl font-bold text-emerald-400 mb-4">👤 Personality Profile</h2>
                <p className="text-gray-200 leading-relaxed text-lg">
                  {analysis.recap.personality_profile}
                </p>
              </div>

              {/* Strengths & Weaknesses Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="bg-gradient-to-br from-green-900/30 to-green-800/10 border border-green-500/40 rounded-lg p-8">
                  <h3 className="text-xl font-bold text-green-400 mb-6 flex items-center">
                    <span className="mr-2">✓</span> Strengths
                  </h3>
                  <ul className="space-y-4">
                    {analysis.recap.strengths.map((strength, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-green-400 font-bold text-lg flex-shrink-0">•</span>
                        <span className="text-gray-200">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="bg-gradient-to-br from-red-900/30 to-red-800/10 border border-red-500/40 rounded-lg p-8">
                  <h3 className="text-xl font-bold text-red-400 mb-6 flex items-center">
                    <span className="mr-2">⚠</span> Weaknesses
                  </h3>
                  <ul className="space-y-4">
                    {analysis.recap.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-red-400 font-bold text-lg flex-shrink-0">•</span>
                        <span className="text-gray-200">{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Playstyle Summary */}
              <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border border-yellow-500/40 rounded-lg p-8">
                <h3 className="text-xl font-bold text-yellow-400 mb-4">🎮 Playstyle Summary</h3>
                <p className="text-gray-200 leading-relaxed">
                  {analysis.recap.playstyle_summary}
                </p>
              </div>

              {/* Actionable Tip */}
              <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/40 rounded-lg p-8">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">💡 Actionable Tip</h3>
                <p className="text-gray-200 leading-relaxed">
                  {analysis.recap.actionable_tip}
                </p>
              </div>

              {/* Fun Highlight */}
              <div className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 border border-pink-500/40 rounded-lg p-8">
                <h3 className="text-xl font-bold text-pink-400 mb-4">⭐ Fan Favorite Moment</h3>
                <p className="text-gray-200 leading-relaxed">
                  {analysis.recap.fun_highlight}
                </p>
              </div>

              {/* Navigation */}
              <div className="flex gap-4 justify-center pt-8">
                <Link
                  href="/"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">No analysis data available</p>
              <Link
                href="/"
                className="mt-4 inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Back to Home
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
