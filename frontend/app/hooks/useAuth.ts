import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export interface UserInfo {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export function useAuth() {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const userCookie = document.cookie
        .split('; ')
        .find((row) => row.startsWith('user_info='));

      if (userCookie) {
        const userJson = userCookie.split('=')[1];
        const decoded = JSON.parse(decodeURIComponent(userJson));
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

  const logout = () => {
    document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    document.cookie = 'user_info=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;';
    router.push('/');
  };

  return { userInfo, loading, error, logout };
}
