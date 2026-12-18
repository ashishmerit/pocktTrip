import { router } from 'expo-router';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton, AppIcon, Eyebrow, SectionHeading } from '@/components/pocket-ui';
import { useTrips } from '@/contexts/trips-context';
import { formatDateRange, toDateKey, type Trip } from '@/data/trips';
import { fonts, palette, radius, shadows, space, typography } from '@/constants/pockettrip-theme';

const arrowIcon = { ios: 'arrow.up.right', android: 'north_east', web: 'north_east' } as const;
const pinIcon = { ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' } as const;
const plusIcon = { ios: 'plus', android: 'add', web: 'add' } as const;

function openTrip(id: string) {
  router.push({ pathname: '/trips/[id]', params: { id } });
}

function FeaturedTrip({ trip, badge }: { trip: Trip; badge: string }) {
  const completed = trip.activities.filter((activity) => activity.completed).length;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open featured trip to ${trip.destination}`}
      onPress={() => openTrip(trip.id)}
      style={({ pressed }) => [styles.featuredCard, pressed && styles.pressed]}>
      <View pointerEvents="none" style={styles.orbitOne} />
      <View pointerEvents="none" style={styles.orbitTwo} />
      <View pointerEvents="none" style={styles.cardSun} />
      <View pointerEvents="none" style={styles.cardHillBack} />
      <View pointerEvents="none" style={styles.cardHillFront} />
      <View style={styles.featureTop}>
        <View style={styles.featureBadge}>
          <View style={styles.badgeDot} />
          <Text style={styles.featureBadgeText}>{badge}</Text>
        </View>
        <View style={styles.featureArrow}>
          <AppIcon name={arrowIcon} color={palette.forest} size={17} />
        </View>
      </View>
      <View style={styles.featureCopy}>
        <Eyebrow light>{formatDateRange(trip.startDate, trip.endDate)}</Eyebrow>
        <Text numberOfLines={2} style={styles.featureTitle}>{trip.destination}</Text>
        <View style={styles.featureMetaRow}>
          <AppIcon name={pinIcon} color={palette.lime} size={14} />
          <Text style={styles.featureMeta}>{trip.activities.length} planned moments</Text>
          <View style={styles.metaDivider} />
          <Text style={styles.featureMeta}>{completed} completed</Text>
        </View>
      </View>
    </Pressable>
  );
}

function TripListItem({ trip }: { trip: Trip }) {
  const remaining = trip.activities.filter((activity) => !activity.completed).length;
  const destination = trip.destination.toLowerCase();
  const tileColor = destination.includes('lisbon')
    ? palette.peach
    : destination.includes('copenhagen')
      ? palette.paleBlue
      : palette.mint;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => openTrip(trip.id)}
      style={({ pressed }) => [styles.tripRow, pressed && styles.pressed]}>
      <View style={[styles.tripThumb, { backgroundColor: tileColor }]}>
        <View style={styles.thumbSun} />
        <View style={styles.thumbRoof} />
        <View style={styles.thumbBuilding} />
        <View style={styles.thumbWindow} />
      </View>
      <View style={styles.tripRowCopy}>
        <Text numberOfLines={1} style={styles.tripRowTitle}>{trip.destination}</Text>
        <Text style={styles.tripRowSub}>{formatDateRange(trip.startDate, trip.endDate)}</Text>
      </View>
      <View style={styles.tripRowRight}>
        <View style={styles.planPill}><Text style={styles.activityCount}>{remaining} {remaining === 1 ? 'plan' : 'plans'}</Text></View>
        <View style={styles.rowArrow}><AppIcon name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} color={palette.forest} size={14} /></View>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { trips, isLoading, loadError, storageError, retryLoad } = useTrips();
  const today = toDateKey(new Date());
  const sortedTrips = useMemo(() => {
    const inProgressOrUpcoming = trips
      .filter((trip) => trip.endDate >= today)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
    const past = trips
      .filter((trip) => trip.endDate < today)
      .sort((a, b) => b.startDate.localeCompare(a.startDate));
    return [...inProgressOrUpcoming, ...past];
  }, [trips, today]);
  const featuredTrip = sortedTrips[0];
  const otherTrips = featuredTrip ? sortedTrips.filter((trip) => trip.id !== featuredTrip.id) : [];
  const featuredBadge = featuredTrip
    ? featuredTrip.endDate < today
      ? 'PAST TRIP'
      : featuredTrip.startDate <= today
        ? 'IN PROGRESS'
        : 'UP NEXT'
    : 'UP NEXT';

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={palette.forest} />
        <Text style={styles.loadingText}>Getting your trips ready…</Text>
      </View>
    );
  }

  if (loadError) {
    return (
      <View style={styles.loadErrorScreen}>
        <View style={styles.emptyIcon}><AppIcon name={pinIcon} color={palette.forest} size={22} /></View>
        <Text style={styles.emptyTitle}>Your trips are safe on this device</Text>
        <Text style={styles.emptyCopy}>{loadError}</Text>
        <ActionButton title="Try again" onPress={() => void retryLoad()} icon={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }} />
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}>
      <View style={styles.topLine}>
        <View style={styles.brandMark}><Text style={styles.brandInitial}>p</Text></View>
        <Text style={styles.brandName}>pockt<Text style={styles.brandTrip}>Trip</Text></Text>
        <View style={styles.profileBubble}><Text style={styles.profileInitials}>A</Text></View>
      </View>

      <View style={styles.welcome}>
        <Eyebrow>YOUR PERSONAL TRAVEL JOURNAL</Eyebrow>
        <Text style={styles.greeting}>A little more{ '\n' }away, soon.</Text>
        <Text style={styles.greetingSub}>Your next great story starts here.</Text>
      </View>

      {storageError ? (
        <View accessibilityRole="alert" style={styles.errorBanner}>
          <Text style={styles.errorText}>{storageError}</Text>
        </View>
      ) : null}

      {featuredTrip ? (
        <View style={styles.featuredSection}>
          <SectionHeading
            title={featuredTrip.endDate < today ? 'Your adventures' : 'Your next escape'}
            detail={`${trips.length} ${trips.length === 1 ? 'trip' : 'trips'}`}
          />
          <FeaturedTrip trip={featuredTrip} badge={featuredBadge} />
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}><AppIcon name={pinIcon} color={palette.forest} size={22} /></View>
          <Text style={styles.emptyTitle}>Your next chapter is waiting</Text>
          <Text style={styles.emptyCopy}>Add a destination and start gathering the little moments you want to remember.</Text>
          <ActionButton title="Plan your first trip" icon={plusIcon} onPress={() => router.push('/create-trip')} />
        </View>
      )}

      {otherTrips.length > 0 ? (
        <View style={styles.tripListSection}>
          <View style={styles.listHeading}>
            <SectionHeading title="All your trips" />
            <Pressable accessibilityRole="button" onPress={() => router.push('/create-trip')} style={styles.smallAdd}>
              <AppIcon name={plusIcon} color={palette.forest} size={16} />
              <Text style={styles.smallAddText}>Add trip</Text>
            </Pressable>
          </View>
          <View style={styles.tripList}>
            {otherTrips.map((trip) => (
              <View key={trip.id}>
                <TripListItem trip={trip} />
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {featuredTrip ? (
        <ActionButton
          title="Plan another trip"
          icon={plusIcon}
          secondary
          onPress={() => router.push('/create-trip')}
          style={styles.bottomButton}
        />
      ) : null}
      <Text style={styles.footerNote}>A pocketful of places to go.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: space.xl, paddingTop: space.base, paddingBottom: space.xxxl, gap: space.xxl },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: palette.canvas },
  loadingText: { color: palette.muted, fontSize: 14 },
  loadErrorScreen: { flex: 1, justifyContent: 'center', padding: space.xl, gap: space.md, backgroundColor: palette.canvas },
  topLine: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  brandMark: { width: 32, height: 32, borderRadius: 12, backgroundColor: palette.forest, alignItems: 'center', justifyContent: 'center' },
  brandInitial: { color: palette.lime, fontFamily: fonts.display, fontSize: 23, fontWeight: '700', lineHeight: 27 },
  brandName: { color: palette.ink, fontSize: 17, fontWeight: '800', letterSpacing: -0.7, flex: 1 },
  brandTrip: { color: palette.forestLight, fontWeight: '500' },
  profileBubble: { height: 36, width: 36, borderRadius: radius.pill, backgroundColor: palette.peach, alignItems: 'center', justifyContent: 'center' },
  profileInitials: { color: palette.ink, fontSize: 13, fontWeight: '800' },
  welcome: { gap: space.sm },
  greeting: { ...typography.display, color: palette.ink },
  greetingSub: { ...typography.body, color: palette.muted },
  featuredSection: { gap: space.md },
  featuredCard: {
    minHeight: 268,
    borderRadius: radius.lg,
    backgroundColor: palette.forest,
    padding: space.xl,
    justifyContent: 'space-between',
    overflow: 'hidden',
    borderCurve: 'continuous',
    boxShadow: shadows.hero,
  },
  orbitOne: { position: 'absolute', width: 205, height: 205, borderRadius: 103, borderWidth: 1, borderColor: 'rgba(215,229,107,0.18)', top: -90, right: -46 },
  orbitTwo: { position: 'absolute', width: 148, height: 148, borderRadius: 74, borderWidth: 1, borderColor: 'rgba(215,229,107,0.18)', top: -62, right: -17 },
  cardSun: { position: 'absolute', height: 72, width: 72, borderRadius: 36, backgroundColor: 'rgba(215,229,107,0.9)', top: 56, right: 62 },
  cardHillBack: { position: 'absolute', width: 208, height: 92, borderTopLeftRadius: 120, borderTopRightRadius: 120, backgroundColor: 'rgba(83,129,91,0.58)', top: 143, right: -32, transform: [{ rotate: '-12deg' }] },
  cardHillFront: { position: 'absolute', width: 184, height: 70, borderTopLeftRadius: 110, borderTopRightRadius: 110, backgroundColor: 'rgba(30,81,62,0.86)', top: 177, right: 67, transform: [{ rotate: '9deg' }] },
  featureTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', zIndex: 1 },
  featureBadge: { borderRadius: radius.pill, paddingVertical: 8, paddingHorizontal: 11, backgroundColor: 'rgba(255,255,255,0.11)', flexDirection: 'row', alignItems: 'center', gap: 7 },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.lime },
  featureBadgeText: { color: palette.paper, fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  featureArrow: { height: 38, width: 38, borderRadius: radius.pill, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  featureCopy: { gap: space.sm, zIndex: 1 },
  featureTitle: { ...typography.heading, color: palette.paper, maxWidth: '88%' },
  featureMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 },
  featureMeta: { color: 'rgba(255,255,255,0.78)', fontSize: 12, fontWeight: '500' },
  metaDivider: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.5)', marginHorizontal: 1 },
  tripListSection: { gap: space.md },
  listHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  smallAdd: { flexDirection: 'row', gap: 4, alignItems: 'center', paddingVertical: 5 },
  smallAddText: { color: palette.forest, fontSize: 13, fontWeight: '700' },
  tripList: { gap: space.sm },
  tripRow: { minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: space.md, backgroundColor: palette.paper, borderRadius: radius.md, borderCurve: 'continuous', padding: space.md, boxShadow: shadows.card },
  tripThumb: { height: 56, width: 56, borderRadius: 17, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  thumbSun: { position: 'absolute', height: 21, width: 21, borderRadius: 11, backgroundColor: 'rgba(255,255,255,0.8)', top: 8, right: 8 },
  thumbRoof: { position: 'absolute', width: 34, height: 20, backgroundColor: palette.forestLight, borderTopLeftRadius: 16, borderTopRightRadius: 16, bottom: 20, left: 11, transform: [{ rotate: '-4deg' }] },
  thumbBuilding: { position: 'absolute', width: 29, height: 25, backgroundColor: palette.forest, bottom: -2, left: 14, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  thumbWindow: { position: 'absolute', width: 5, height: 7, backgroundColor: palette.lime, bottom: 8, left: 26, borderRadius: 2 },
  tripRowCopy: { flex: 1, gap: 5 },
  tripRowTitle: { color: palette.ink, fontSize: 15, lineHeight: 20, fontWeight: '700', letterSpacing: -0.15 },
  tripRowSub: { color: palette.muted, fontSize: 12, lineHeight: 17 },
  tripRowRight: { alignItems: 'flex-end', gap: 7 },
  planPill: { backgroundColor: palette.canvas, paddingVertical: 4, paddingHorizontal: 8, borderRadius: radius.pill },
  rowArrow: { width: 24, height: 24, borderRadius: 12, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' },
  activityCount: { color: palette.forest, fontSize: 10, fontWeight: '700' },
  emptyCard: { backgroundColor: palette.paper, borderRadius: radius.lg, padding: space.xl, gap: space.md, borderCurve: 'continuous', boxShadow: shadows.lifted },
  emptyIcon: { height: 50, width: 50, backgroundColor: palette.mint, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { ...typography.heading, color: palette.ink, fontSize: 24, lineHeight: 30 },
  emptyCopy: { ...typography.body, color: palette.muted },
  errorBanner: { padding: space.md, backgroundColor: palette.dangerSurface, borderRadius: radius.sm },
  errorText: { color: palette.danger, fontSize: 13, lineHeight: 18 },
  bottomButton: { marginTop: -8 },
  footerNote: { color: palette.muted, fontFamily: fonts.display, fontSize: 14, fontStyle: 'italic', textAlign: 'center' },
  pressed: { opacity: 0.8 },
});
