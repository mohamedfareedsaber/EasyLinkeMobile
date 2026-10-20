import { useEffect, useState } from 'react';

import { mockRepositories } from '@/data/mock';
import type { HomeDashboard } from '@/domain/entities/HomeDashboard';

/**
 * Loads Home dashboard from the repository port (mock in demo).
 * Swap data source later without changing HomeScreen.
 */
export function useHomeDashboard() {
  const [dashboard, setDashboard] = useState<HomeDashboard | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    void mockRepositories.home.getDashboard().then((data) => {
      if (isMounted) {
        setDashboard(data);
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return { dashboard, isLoading };
}
