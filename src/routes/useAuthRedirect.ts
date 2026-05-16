import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

export function useAuthRedirect() {
  const router = useRouter();
  const segments = useSegments();
  const { isAuthenticated, loading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (loading) return;

    const inApp = segments[0] === '(app)';
    const inAuth = segments[0] === '(auth)';
    const inIndex = segments.length === 0 || segments[0] === 'index';

    if (isAuthenticated && (inAuth || inIndex)) {
      router.replace('/(app)/dashboard');
    } else if (!isAuthenticated && (inApp || inIndex)) {
      router.replace('/(auth)');
    }
  }, [isAuthenticated, loading]);
}
