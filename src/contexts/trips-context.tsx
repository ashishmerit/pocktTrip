import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { createDemoTrips, isValidDateKey, type Activity, type Trip } from '@/data/trips';

const STORAGE_KEY = 'pockttrip.trips.v1';

type TripsContextValue = {
  trips: Trip[];
  isLoading: boolean;
  loadError: string | null;
  storageError: string | null;
  retryLoad: () => Promise<void>;
  addTrip: (trip: Omit<Trip, 'activities'>) => Promise<boolean>;
  deleteTrip: (tripId: string) => Promise<boolean>;
  saveActivity: (tripId: string, activity: Activity) => Promise<boolean>;
  deleteActivity: (tripId: string, activityId: string) => Promise<boolean>;
};

const TripsContext = createContext<TripsContextValue | null>(null);

export function TripsProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [storageError, setStorageError] = useState<string | null>(null);
  const tripsRef = useRef<Trip[]>([]);
  const writeQueue = useRef<Promise<boolean>>(Promise.resolve(true));

  const loadTrips = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      setLoadError(null);
      setStorageError(null);
      let loadedTrips: Trip[];

      if (stored === null) {
        loadedTrips = createDemoTrips();
        try {
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(loadedTrips));
        } catch {
          setStorageError('Trips are available, but this device could not save them yet.');
        }
      } else {
        const parsed: unknown = JSON.parse(stored);
        if (!isTripArray(parsed)) throw new Error('Saved trip data is invalid.');
        loadedTrips = parsed;
      }

      tripsRef.current = loadedTrips;
      setTrips(loadedTrips);
    } catch {
      tripsRef.current = [];
      setTrips([]);
      setLoadError('PocketTrip could not read saved trips from this device. Check your device storage and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const task = setTimeout(() => void loadTrips(), 0);
    return () => clearTimeout(task);
  }, [loadTrips]);

  const retryLoad = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    setStorageError(null);
    await loadTrips();
  }, [loadTrips]);

  const commit = useCallback((update: (current: Trip[]) => Trip[]) => {
    const operation = writeQueue.current.then(async () => {
      try {
        const nextTrips = update(tripsRef.current);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextTrips));
        tripsRef.current = nextTrips;
        setTrips(nextTrips);
        setStorageError(null);
        return true;
      } catch {
        setStorageError('PocketTrip could not save that change. Check your device storage and try again.');
        return false;
      }
    });

    writeQueue.current = operation.then(() => true);
    return operation;
  }, []);

  const value = useMemo<TripsContextValue>(
    () => ({
      trips,
      isLoading,
      loadError,
      storageError,
      retryLoad,
      addTrip: async (trip) => commit((current) => [...current, { ...trip, activities: [] }]),
      deleteTrip: async (tripId) => commit((current) => current.filter((trip) => trip.id !== tripId)),
      saveActivity: async (tripId, activity) =>
        commit((current) =>
          current.map((trip) => {
            if (trip.id !== tripId) return trip;
            const exists = trip.activities.some((item) => item.id === activity.id);
            const activities = exists
              ? trip.activities.map((item) => (item.id === activity.id ? activity : item))
              : [...trip.activities, activity];
            return { ...trip, activities };
          }),
        ),
      deleteActivity: async (tripId, activityId) =>
        commit((current) =>
          current.map((trip) =>
            trip.id === tripId
              ? { ...trip, activities: trip.activities.filter((activity) => activity.id !== activityId) }
              : trip,
          ),
        ),
    }),
    [trips, isLoading, loadError, storageError, retryLoad, commit],
  );

  return <TripsContext value={value}>{children}</TripsContext>;
}

function isDateKey(value: unknown): value is string {
  return typeof value === 'string' && isValidDateKey(value);
}

function isActivity(value: unknown): value is Activity {
  if (!value || typeof value !== 'object') return false;
  const activity = value as Partial<Activity>;
  return (
    typeof activity.id === 'string' &&
    activity.id.length > 0 &&
    typeof activity.title === 'string' &&
    activity.title.trim().length > 0 &&
    isDateKey(activity.date) &&
    (activity.time === undefined || (typeof activity.time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(activity.time))) &&
    typeof activity.completed === 'boolean'
  );
}

function isTrip(value: unknown): value is Trip {
  if (!value || typeof value !== 'object') return false;
  const trip = value as Partial<Trip>;
  if (
    typeof trip.id !== 'string' ||
    !trip.id ||
    typeof trip.destination !== 'string' ||
    !trip.destination.trim() ||
    !isDateKey(trip.startDate) ||
    !isDateKey(trip.endDate) ||
    trip.endDate < trip.startDate ||
    !Array.isArray(trip.activities) ||
    !trip.activities.every(isActivity)
  ) {
    return false;
  }
  return trip.activities.every((activity) => activity.date >= trip.startDate! && activity.date <= trip.endDate!);
}

function isTripArray(value: unknown): value is Trip[] {
  return Array.isArray(value) && value.every(isTrip);
}

export function useTrips() {
  const context = use(TripsContext);
  if (!context) throw new Error('useTrips must be used inside TripsProvider');
  return context;
}
