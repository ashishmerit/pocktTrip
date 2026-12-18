import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useState } from 'react';

import { createDemoTrips, type Activity, type Trip } from '@/data/trips';

const STORAGE_KEY = 'pockttrip.trips.v1';

type TripsContextValue = {
  trips: Trip[];
  isReady: boolean;
  storageError: string | null;
  addTrip: (trip: Omit<Trip, 'activities'>) => Promise<boolean>;
  saveActivity: (tripId: string, activity: Activity) => Promise<boolean>;
  deleteActivity: (tripId: string, activityId: string) => Promise<boolean>;
};

const TripsContext = createContext<TripsContextValue | null>(null);

export function TripsProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadTrips() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        const loaded = stored ? (JSON.parse(stored) as Trip[]) : createDemoTrips();
        if (!stored) await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
        if (isMounted) setTrips(loaded);
      } catch {
        if (isMounted) {
          setTrips(createDemoTrips());
          setStorageError('Your saved trips could not be loaded. You can still explore the app.');
        }
      } finally {
        if (isMounted) setIsReady(true);
      }
    }
    void loadTrips();
    return () => {
      isMounted = false;
    };
  }, []);

  const commit = useCallback(async (nextTrips: Trip[]) => {
    const previous = trips;
    setTrips(nextTrips);
    setStorageError(null);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextTrips));
      return true;
    } catch {
      setTrips(previous);
      setStorageError('Could not save that change. Please try again.');
      return false;
    }
  }, [trips]);

  const value = useMemo<TripsContextValue>(
    () => ({
      trips,
      isReady,
      storageError,
      addTrip: async (trip) => commit([...trips, { ...trip, activities: [] }]),
      saveActivity: async (tripId, activity) =>
        commit(
          trips.map((trip) => {
            if (trip.id !== tripId) return trip;
            const exists = trip.activities.some((item) => item.id === activity.id);
            const activities = exists
              ? trip.activities.map((item) => (item.id === activity.id ? activity : item))
              : [...trip.activities, activity];
            return { ...trip, activities };
          }),
        ),
      deleteActivity: async (tripId, activityId) =>
        commit(
          trips.map((trip) =>
            trip.id === tripId
              ? { ...trip, activities: trip.activities.filter((activity) => activity.id !== activityId) }
              : trip,
          ),
        ),
    }),
    [trips, isReady, storageError, commit],
  );

  return <TripsContext value={value}>{children}</TripsContext>;
}

export function useTrips() {
  const context = use(TripsContext);
  if (!context) throw new Error('useTrips must be used inside TripsProvider');
  return context;
}
