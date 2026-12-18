import { DateTimePicker } from '@expo/ui/community/datetime-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ActionButton, AppIcon, Eyebrow, FormField } from '@/components/pocket-ui';
import { useTrips } from '@/contexts/trips-context';
import { fromDateKey, formatDate, isValidDateKey, toDateKey } from '@/data/trips';
import { palette, radius, shadows, space, typography } from '@/constants/pockettrip-theme';

type PickerTarget = 'start' | 'end' | null;

export default function CreateTripScreen() {
  const { addTrip, isLoading, loadError, retryLoad, storageError } = useTrips();
  const today = toDateKey(new Date());
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleCreate() {
    const cleanDestination = destination.trim();
    if (!cleanDestination) {
      setError('Add a destination to give this trip a name.');
      return;
    }
    if (cleanDestination.length > 80) {
      setError('Keep the destination under 80 characters.');
      return;
    }
    if (!isValidDateKey(startDate) || !isValidDateKey(endDate)) {
      setError('Choose a valid departure and return date.');
      return;
    }
    if (endDate < startDate) {
      setError('Your return date cannot be before your departure date.');
      return;
    }

    setError(null);
    setIsSaving(true);
    const id = `trip-${Date.now()}`;
    const saved = await addTrip({ id, destination: cleanDestination, startDate, endDate });
    setIsSaving(false);
    if (saved) router.replace({ pathname: '/trips/[id]', params: { id } });
    else setError('Your trip could not be saved. Please try again.');
  }

  function showPicker(target: Exclude<PickerTarget, null>) {
    setError(null);
    setPickerTarget((current) => (current === target ? null : target));
  }

  if (isLoading) {
    return <View style={styles.stateScreen}><ActivityIndicator color={palette.forest} /><Text style={styles.stateText}>Loading your trips…</Text></View>;
  }

  if (loadError) {
    return (
      <View style={styles.stateScreen}>
        <Text style={styles.stateTitle}>Could not open your trips</Text>
        <Text style={styles.subtitle}>{loadError}</Text>
        <ActionButton title="Try again" onPress={() => void retryLoad()} icon={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <View style={styles.introIcon}><AppIcon name={{ ios: 'suitcase.rolling', android: 'luggage', web: 'luggage' }} color={palette.forest} size={22} /></View>
          <Eyebrow>A FRESH PAGE IN YOUR PASSPORT</Eyebrow>
          <Text style={styles.title}>Where to{ '\n' }next?</Text>
          <Text style={styles.subtitle}>Start with the place. The good bits come naturally.</Text>
        </View>

        <View style={styles.formCard}>
          <FormField
            label="Destination"
            value={destination}
            onChangeText={(value) => { setDestination(value); setError(null); }}
            placeholder="e.g. Kyoto, Japan"
            icon={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
            autoCapitalize="words"
            autoCorrect={false}
            maxLength={80}
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          <View style={styles.fieldDivider} />

          <View style={styles.dateRow}>
            <DateField label="DEPARTURE" value={startDate} open={pickerTarget === 'start'} onPress={() => showPicker('start')} />
            <View style={styles.dateArrow}><AppIcon name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} color={palette.muted} size={15} /></View>
            <DateField label="RETURN" value={endDate} open={pickerTarget === 'end'} onPress={() => showPicker('end')} />
          </View>

          {pickerTarget ? (
            <View style={styles.pickerWrap}>
              <DateTimePicker
                key={pickerTarget}
                value={fromDateKey(pickerTarget === 'start' ? startDate : endDate)}
                mode="date"
                presentation="dialog"
                accentColor={palette.forest}
                minimumDate={pickerTarget === 'end' ? fromDateKey(startDate) : undefined}
                onValueChange={(_event, date) => {
                  if (pickerTarget === 'start') {
                    const nextStart = toDateKey(date);
                    setStartDate(nextStart);
                    if (endDate < nextStart) setEndDate(nextStart);
                  } else {
                    setEndDate(toDateKey(date));
                  }
                  setError(null);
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
        </View>

        <View style={styles.reassurance}>
          <View style={styles.reassuranceIcon}><AppIcon name={{ ios: 'sparkle', android: 'auto_awesome', web: 'auto_awesome' }} color={palette.forest} size={15} /></View>
          <Text style={styles.reassuranceText}>Your plans stay on this device, ready when you are.</Text>
        </View>

        {error || storageError ? (
          <View accessibilityRole="alert" style={styles.errorBanner}>
            <Text style={styles.errorText}>{error ?? storageError}</Text>
          </View>
        ) : null}

        <ActionButton title={isSaving ? 'Saving your trip…' : 'Create trip'} onPress={() => void handleCreate()} disabled={isSaving} icon={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function DateField({
  label,
  value,
  open,
  onPress,
}: {
  label: string;
  value: string;
  open: boolean;
  onPress: () => void;
}) {
  return (
    <View style={styles.dateField}>
      <Text style={styles.label}>{label}</Text>
      <ActionButton
        title={formatDate(value, { weekday: 'short', month: 'short', day: 'numeric' })}
        onPress={onPress}
        secondary={!open}
        style={styles.dateButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  stateScreen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.xl, gap: space.md, backgroundColor: palette.canvas },
  stateText: { color: palette.muted, fontSize: 14, textAlign: 'center' },
  stateTitle: { ...typography.serifTitle, color: palette.ink, textAlign: 'center' },
  content: { flexGrow: 1, padding: space.xl, paddingBottom: space.xxxl, gap: space.xl },
  intro: { gap: space.sm, paddingTop: space.xs },
  introIcon: { width: 50, height: 50, borderRadius: 18, backgroundColor: palette.mint, alignItems: 'center', justifyContent: 'center', marginBottom: space.xs },
  title: { ...typography.display, color: palette.ink },
  subtitle: { ...typography.body, color: palette.muted, maxWidth: 300 },
  formCard: { backgroundColor: palette.paper, borderRadius: radius.lg, padding: space.lg, gap: space.lg, borderCurve: 'continuous', boxShadow: shadows.lifted },
  fieldDivider: { height: 1, backgroundColor: palette.line },
  dateRow: { flexDirection: 'row', alignItems: 'flex-end', gap: space.sm },
  dateField: { flex: 1, gap: space.sm },
  label: { ...typography.eyebrow, color: palette.muted },
  dateArrow: { height: 52, alignItems: 'center', justifyContent: 'center' },
  dateButton: { minHeight: 52, paddingHorizontal: space.sm, borderRadius: radius.sm },
  pickerWrap: { borderTopWidth: 1, borderTopColor: palette.line, paddingTop: 10, alignItems: 'center' },
  pickerDone: { minHeight: 44, minWidth: 52, alignSelf: 'flex-end', alignItems: 'center', justifyContent: 'center', paddingHorizontal: space.md },
  pickerDoneText: { color: palette.forest, fontSize: 13, fontWeight: '800' },
  reassurance: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: 2 },
  reassuranceIcon: { width: 28, height: 28, borderRadius: 10, backgroundColor: '#EAF0D5', alignItems: 'center', justifyContent: 'center' },
  reassuranceText: { color: palette.muted, fontSize: 12, flex: 1, lineHeight: 18 },
  errorBanner: { padding: space.md, backgroundColor: palette.dangerSurface, borderRadius: radius.sm },
  errorText: { color: palette.danger, fontSize: 13, lineHeight: 18 },
});
