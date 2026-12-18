import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';

import { ActionButton, AppIcon, Eyebrow, FormField, IconButton, SectionHeading } from '@/components/pocket-ui';
import { useTrips } from '@/contexts/trips-context';
import { formatDate, formatDateRange, fromDateKey, isValidDateKey, toDateKey, type Activity } from '@/data/trips';
import { fonts, palette, radius, shadows, space, typography } from '@/constants/pockettrip-theme';

type PickerTarget = 'date' | 'time' | null;

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { trips, isLoading, loadError, retryLoad, storageError, saveActivity, deleteActivity, deleteTrip } = useTrips();
  const trip = trips.find((item) => item.id === id);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [activityDate, setActivityDate] = useState('');
  const [activityTime, setActivityTime] = useState('');
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSavingActivity, setIsSavingActivity] = useState(false);
  const [isDeletingTrip, setIsDeletingTrip] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);

  const activities = useMemo(() => {
    if (!trip) return [];
    return [...trip.activities].sort((a, b) => {
      const dayOrder = a.date.localeCompare(b.date);
      if (dayOrder !== 0) return dayOrder;
      if (!a.time) return b.time ? 1 : 0;
      if (!b.time) return -1;
      return a.time.localeCompare(b.time);
    });
  }, [trip]);

  useEffect(() => {
    if (!isEditing) return;
    const frame = requestAnimationFrame(() => scrollRef.current?.scrollToEnd({ animated: true }));
    return () => cancelAnimationFrame(frame);
  }, [isEditing]);

  if (isLoading) {
    return <View style={styles.loading}><ActivityIndicator color={palette.forest} /><Text style={styles.notFoundCopy}>Loading your trip…</Text></View>;
  }
  if (loadError) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>Could not open this trip</Text>
        <Text style={styles.notFoundCopy}>{loadError}</Text>
        <ActionButton title="Try again" onPress={() => void retryLoad()} icon={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }} />
      </View>
    );
  }
  if (!trip) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>Trip not found</Text>
        <Text style={styles.notFoundCopy}>It may have been removed from this device.</Text>
        <ActionButton title="Back to trips" onPress={() => router.replace('/')} />
      </View>
    );
  }

  const currentTrip = trip;

  const completedCount = currentTrip.activities.filter((activity) => activity.completed).length;
  const progress = currentTrip.activities.length ? completedCount / currentTrip.activities.length : 0;

  function beginAdd() {
    setEditingId(null);
    setTitle('');
    setActivityDate(currentTrip.startDate);
    setActivityTime('');
    setFormError(null);
    setPickerTarget(null);
    setIsEditing(true);
  }

  function beginEdit(activity: Activity) {
    setEditingId(activity.id);
    setTitle(activity.title);
    setActivityDate(activity.date);
    setActivityTime(activity.time ?? '');
    setFormError(null);
    setPickerTarget(null);
    setIsEditing(true);
  }

  async function handleSaveActivity() {
    if (!title.trim()) {
      setFormError('Give this moment a title first.');
      return;
    }
    if (title.trim().length > 120) {
      setFormError('Keep the activity title under 120 characters.');
      return;
    }
    if (!isValidDateKey(activityDate) || activityDate < currentTrip.startDate || activityDate > currentTrip.endDate) {
      setFormError('Choose a date within your trip.');
      return;
    }
    if (activityTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(activityTime)) {
      setFormError('Choose a valid activity time.');
      return;
    }
    const activity: Activity = {
      id: editingId ?? `activity-${Date.now()}`,
      title: title.trim(),
      date: activityDate,
      ...(activityTime ? { time: activityTime } : {}),
      completed: currentTrip.activities.find((item) => item.id === editingId)?.completed ?? false,
    };
    setIsSavingActivity(true);
    const success = await saveActivity(currentTrip.id, activity);
    setIsSavingActivity(false);
    if (success) {
      setIsEditing(false);
      setFormError(null);
    } else {
      setFormError('This activity could not be saved. Please try again.');
    }
  }

  async function toggleComplete(activity: Activity) {
    await saveActivity(currentTrip.id, { ...activity, completed: !activity.completed });
  }

  function confirmDelete(activity: Activity) {
    Alert.alert('Remove this activity?', `${activity.title} will be removed from your plan.`, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => void deleteActivity(currentTrip.id, activity.id) },
    ]);
  }

  async function removeTrip() {
    setIsDeletingTrip(true);
    const success = await deleteTrip(currentTrip.id);
    setIsDeletingTrip(false);
    if (success) router.replace('/');
  }

  function confirmDeleteTrip() {
    Alert.alert('Delete this trip?', `${currentTrip.destination} and its activities will be removed from this device.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete trip', style: 'destructive', onPress: () => void removeTrip() },
    ]);
  }

  function setTimeFromDate(date: Date) {
    setActivityTime(`${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`);
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Stack.Screen options={{
        title: currentTrip.destination,
        headerRight: () => (
          <IconButton
            name={{ ios: 'trash', android: 'delete', web: 'delete' }}
            label={`Delete trip to ${currentTrip.destination}`}
            onPress={confirmDeleteTrip}
            color={palette.danger}
            background={palette.dangerSurface}
            disabled={isDeletingTrip}
          />
        ),
      }} />
      <ScrollView
        ref={scrollRef}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View pointerEvents="none" style={styles.heroCircle} />
          <View pointerEvents="none" style={styles.heroSun} />
          <View pointerEvents="none" style={styles.heroLandscape} />
          <View style={styles.heroTop}>
            <View style={styles.heroPill}><AppIcon name={{ ios: 'airplane', android: 'flight', web: 'flight' }} color={palette.lime} size={14} /><Text style={styles.heroPillText}>YOUR JOURNEY</Text></View>
          <View style={styles.heroCount}><Text style={styles.heroCountNumber}>{String(currentTrip.activities.length).padStart(2, '0')}</Text><Text style={styles.heroCountLabel}>PLANNED</Text></View>
          </View>
          <View style={styles.heroBottom}>
            <Text style={styles.destination}>{currentTrip.destination}</Text>
            <View style={styles.heroDateRow}><AppIcon name={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }} color={palette.lime} size={15} /><Text style={styles.heroDates}>{formatDateRange(currentTrip.startDate, currentTrip.endDate)}</Text></View>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View><Eyebrow>THE LITTLE THINGS</Eyebrow><Text style={styles.progressTitle}>{completedCount} of {currentTrip.activities.length} moments done</Text></View>
            <Text style={styles.progressPercent}>{Math.round(progress * 100)}%</Text>
          </View>
          <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} /></View>
        </View>

        {storageError ? <View accessibilityRole="alert" style={styles.errorBanner}><Text style={styles.errorText}>{storageError}</Text></View> : null}

        <View style={styles.activitySection}>
          <View style={styles.activityHeading}>
            <SectionHeading title="The itinerary" detail={`${activities.length} ${activities.length === 1 ? 'moment' : 'moments'}`} />
            <IconButton name={{ ios: 'plus', android: 'add', web: 'add' }} label="Add activity" onPress={beginAdd} background={palette.lime} />
          </View>

          {activities.length ? (
            <View style={styles.activityList}>
              {activities.map((activity, index) => (
                <View key={activity.id}>
                  {index > 0 ? <View style={styles.activityDivider} /> : null}
                  <ActivityRow activity={activity} onToggle={() => void toggleComplete(activity)} onEdit={() => beginEdit(activity)} onDelete={() => confirmDelete(activity)} />
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyActivities}>
              <View style={styles.emptyActivityIcon}><AppIcon name={{ ios: 'sun.max', android: 'wb_sunny', web: 'wb_sunny' }} color={palette.forest} size={21} /></View>
              <Text style={styles.emptyActivityTitle}>Leave room for discovery</Text>
              <Text style={styles.emptyActivityCopy}>Add a cafe, a slow morning, or that place you have been meaning to see.</Text>
              <ActionButton title="Add your first activity" onPress={beginAdd} icon={{ ios: 'plus', android: 'add', web: 'add' }} secondary />
            </View>
          )}

          {isEditing ? (
            <View style={styles.composer}>
              <View style={styles.composerHeading}>
                <View style={{ gap: 4 }}><Eyebrow>{editingId ? 'MAKE IT YOURS' : 'ADD A MOMENT'}</Eyebrow><Text style={styles.composerTitle}>{editingId ? 'Edit activity' : 'A little something to do'}</Text></View>
                <IconButton name={{ ios: 'xmark', android: 'close', web: 'close' }} label="Close activity form" onPress={() => setIsEditing(false)} background={palette.canvas} />
              </View>
              <FormField
                label="Activity"
                value={title}
                onChangeText={(value) => { setTitle(value); setFormError(null); }}
                placeholder="e.g. Find the best local coffee"
                icon={{ ios: 'sparkle', android: 'auto_awesome', web: 'auto_awesome' }}
                autoCapitalize="sentences"
                maxLength={120}
                onSubmitEditing={() => Keyboard.dismiss()}
              />
              <View style={styles.formDivider} />
              <View style={styles.composerDates}>
                <View style={styles.composerDateColumn}>
                  <Text style={styles.inputLabel}>DAY</Text>
                  <Pressable onPress={() => setPickerTarget((current) => current === 'date' ? null : 'date')} style={styles.dateValueButton}>
                    <AppIcon name={{ ios: 'calendar', android: 'calendar_month', web: 'calendar_month' }} color={palette.forest} size={15} />
                    <Text style={styles.dateValue}>{activityDate ? formatDate(activityDate, { weekday: 'short', month: 'short', day: 'numeric' }) : 'Choose day'}</Text>
                  </Pressable>
                </View>
                <View style={styles.composerDateColumn}>
                  <Text style={styles.inputLabel}>TIME · OPTIONAL</Text>
                  <Pressable onPress={() => setPickerTarget((current) => current === 'time' ? null : 'time')} style={styles.dateValueButton}>
                    <AppIcon name={{ ios: 'clock', android: 'schedule', web: 'schedule' }} color={palette.forest} size={15} />
                    <Text style={styles.dateValue}>{activityTime ? formatTime(activityTime) : 'Add a time'}</Text>
                    {activityTime ? <Pressable accessibilityRole="button" accessibilityLabel="Clear activity time" onPress={() => setActivityTime('')}><AppIcon name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }} color={palette.muted} size={15} /></Pressable> : null}
                  </Pressable>
                </View>
              </View>
              {pickerTarget ? (
                <View style={styles.pickerWrap}>
                  <DateTimePicker
                    key={pickerTarget}
                    value={pickerTarget === 'date' ? fromDateKey(activityDate || currentTrip.startDate) : timeAsDate(activityTime)}
                    mode={pickerTarget === 'date' ? 'date' : 'time'}
                    presentation="dialog"
                    accentColor={palette.forest}
                    minimumDate={pickerTarget === 'date' ? fromDateKey(currentTrip.startDate) : undefined}
                    maximumDate={pickerTarget === 'date' ? fromDateKey(currentTrip.endDate) : undefined}
                    onValueChange={(_event, date) => {
                      if (pickerTarget === 'date') setActivityDate(toDateKey(date));
                      else setTimeFromDate(date);
                      setFormError(null);
                      if (Platform.OS === 'android') setPickerTarget(null);
                    }}
                    onDismiss={() => setPickerTarget(null)}
                  />
                  {Platform.OS === 'ios' ? (
                    <Pressable accessibilityRole="button" onPress={() => setPickerTarget(null)} style={styles.pickerDone}>
                      <Text style={styles.pickerDoneText}>Done</Text>
                    </Pressable>
                  ) : null}
                </View>
              ) : null}
              {formError ? <Text accessibilityRole="alert" style={styles.formError}>{formError}</Text> : null}
              <ActionButton
                title={isSavingActivity ? 'Saving activity…' : editingId ? 'Save changes' : 'Add to itinerary'}
                onPress={() => void handleSaveActivity()}
                disabled={isSavingActivity}
              />
            </View>
          ) : null}
        </View>
        <View style={styles.endNote}><View style={styles.endLine} /><Text style={styles.endText}>Savor the in-between.</Text><View style={styles.endLine} /></View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function ActivityRow({
  activity,
  onToggle,
  onEdit,
  onDelete,
}: {
  activity: Activity;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={styles.activityRow}>
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: activity.completed }} accessibilityLabel={`Mark ${activity.title} ${activity.completed ? 'incomplete' : 'complete'}`} onPress={onToggle} style={[styles.check, activity.completed && styles.checkDone]}>
        {activity.completed ? <AppIcon name={{ ios: 'checkmark', android: 'check', web: 'check' }} color={palette.paper} size={14} /> : null}
      </Pressable>
      <View style={styles.activityCopy}>
        <Text style={[styles.activityTitle, activity.completed && styles.activityTitleDone]}>{activity.title}</Text>
        <View style={styles.activityMeta}>
          <Text style={styles.activityMetaText}>{formatDate(activity.date, { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
          {activity.time ? <><View style={styles.tinyDot} /><Text style={styles.activityMetaText}>{formatTime(activity.time)}</Text></> : null}
        </View>
      </View>
      <View style={styles.rowActions}>
        <IconButton name={{ ios: 'pencil', android: 'edit', web: 'edit' }} label={`Edit ${activity.title}`} onPress={onEdit} background={palette.canvas} />
        <IconButton name={{ ios: 'trash', android: 'delete', web: 'delete' }} label={`Delete ${activity.title}`} onPress={onDelete} color={palette.danger} background="#FCEBE5" />
      </View>
    </View>
  );
}

function formatTime(value: string) {
  const [hour, minute] = value.split(':').map(Number);
  return new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(2020, 0, 1, hour, minute));
}

function timeAsDate(value: string) {
  if (!value) return new Date();
  const [hour, minute] = value.split(':').map(Number);
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: space.xl, paddingBottom: space.xxxl, gap: space.lg },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.canvas },
  notFound: { flex: 1, justifyContent: 'center', padding: space.xl, gap: space.md },
  notFoundTitle: { ...typography.heading, color: palette.ink },
  notFoundCopy: { ...typography.body, color: palette.muted },
  hero: { minHeight: 244, backgroundColor: palette.forest, borderRadius: radius.lg, padding: space.xl, justifyContent: 'space-between', overflow: 'hidden', borderCurve: 'continuous', boxShadow: shadows.hero },
  heroCircle: { position: 'absolute', width: 235, height: 235, borderRadius: 118, borderWidth: 1, borderColor: 'rgba(215,229,107,0.2)', top: -104, right: -68 },
  heroSun: { position: 'absolute', height: 66, width: 66, borderRadius: 33, backgroundColor: 'rgba(215,229,107,0.9)', top: 54, right: 55 },
  heroLandscape: { position: 'absolute', width: 205, height: 83, borderTopLeftRadius: 120, borderTopRightRadius: 120, backgroundColor: 'rgba(83,129,91,0.64)', top: 144, right: -40, transform: [{ rotate: '-10deg' }] },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  heroPill: { flexDirection: 'row', gap: 7, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.11)', borderRadius: radius.pill, paddingVertical: 8, paddingHorizontal: 10 },
  heroPillText: { color: palette.paper, fontSize: 9, letterSpacing: 1.2, fontWeight: '800' },
  heroCount: { alignItems: 'flex-end', gap: 1 },
  heroCountNumber: { color: palette.lime, fontFamily: 'Georgia', fontSize: 25, lineHeight: 27 },
  heroCountLabel: { color: 'rgba(255,255,255,0.55)', fontSize: 8, fontWeight: '800', letterSpacing: 1.1 },
  heroBottom: { gap: 11 },
  destination: { ...typography.heading, color: palette.paper },
  heroDateRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroDates: { color: 'rgba(255,255,255,0.82)', fontSize: 13, fontWeight: '600' },
  progressCard: { backgroundColor: palette.paper, padding: space.lg, borderRadius: radius.md, gap: space.md, borderCurve: 'continuous', boxShadow: shadows.card },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressTitle: { marginTop: space.xs, color: palette.ink, fontSize: 14, lineHeight: 20, fontWeight: '700' },
  progressPercent: { fontSize: 13, color: palette.forest, fontWeight: '800', fontVariant: ['tabular-nums'] },
  progressTrack: { height: 7, borderRadius: radius.pill, backgroundColor: palette.canvas, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radius.pill, backgroundColor: palette.lime },
  errorBanner: { padding: space.md, backgroundColor: palette.dangerSurface, borderRadius: radius.sm },
  errorText: { color: palette.danger, fontSize: 13, lineHeight: 18 },
  activitySection: { gap: space.md },
  activityHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activityList: { backgroundColor: palette.paper, borderRadius: radius.md, paddingHorizontal: space.md, borderCurve: 'continuous', boxShadow: shadows.card },
  activityRow: { minHeight: 88, flexDirection: 'row', alignItems: 'center', gap: space.sm },
  check: { height: 26, width: 26, borderRadius: 9, borderWidth: 1.5, borderColor: '#C8D0C8', alignItems: 'center', justifyContent: 'center' },
  checkDone: { backgroundColor: palette.forest, borderColor: palette.forest },
  activityCopy: { flex: 1, gap: space.xs },
  activityTitle: { color: palette.ink, fontSize: 14, lineHeight: 19, fontWeight: '700' },
  activityTitleDone: { color: palette.muted, textDecorationLine: 'line-through' },
  activityMeta: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  activityMetaText: { color: palette.muted, fontSize: 11, fontWeight: '500' },
  tinyDot: { width: 3, height: 3, backgroundColor: '#B6BDB6', borderRadius: 2 },
  activityDivider: { height: 1, backgroundColor: palette.line, marginLeft: 34 },
  rowActions: { flexDirection: 'row', gap: 6 },
  emptyActivities: { padding: space.xl, backgroundColor: palette.paper, borderRadius: radius.md, gap: space.md, borderCurve: 'continuous', boxShadow: shadows.card },
  emptyActivityIcon: { height: 44, width: 44, borderRadius: 15, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center' },
  emptyActivityTitle: { ...typography.serifTitle, color: palette.ink },
  emptyActivityCopy: { color: palette.muted, fontSize: 13, lineHeight: 20 },
  composer: { backgroundColor: palette.paper, borderRadius: radius.md, padding: space.lg, gap: space.md, borderCurve: 'continuous', boxShadow: shadows.card },
  composerHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  composerTitle: { ...typography.serifTitle, color: palette.ink },
  inputLabel: { ...typography.eyebrow, color: palette.muted, fontSize: 9 },
  formDivider: { height: 1, backgroundColor: palette.line },
  composerDates: { flexDirection: 'row', gap: space.sm },
  composerDateColumn: { flex: 1, gap: space.sm },
  dateValueButton: { minHeight: 48, borderRadius: radius.sm, backgroundColor: palette.field, borderWidth: 1, borderColor: palette.line, paddingHorizontal: space.sm, flexDirection: 'row', alignItems: 'center', gap: space.xs },
  dateValue: { color: palette.ink, fontSize: 12, fontWeight: '700', flex: 1 },
  pickerWrap: { alignItems: 'center', paddingVertical: 4 },
  pickerDone: { minHeight: 44, minWidth: 52, alignSelf: 'flex-end', alignItems: 'center', justifyContent: 'center', paddingHorizontal: space.md },
  pickerDoneText: { color: palette.forest, fontSize: 13, fontWeight: '800' },
  formError: { color: palette.danger, fontSize: 12 },
  endNote: { flexDirection: 'row', alignItems: 'center', gap: 11, justifyContent: 'center', paddingTop: 5 },
  endLine: { flex: 1, height: 1, backgroundColor: palette.line },
  endText: { color: palette.muted, fontFamily: fonts.display, fontSize: 13, fontStyle: 'italic' },
});
