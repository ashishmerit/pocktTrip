import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, Text, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';

import { palette, radius, space, typography } from '@/constants/pockettrip-theme';

type SymbolNames = SymbolViewProps['name'];

export function AppIcon({
  name,
  color = palette.ink,
  size = 18,
}: {
  name: SymbolNames;
  color?: string;
  size?: number;
}) {
  return <SymbolView name={name} tintColor={color} size={size} />;
}

export function ActionButton({
  title,
  onPress,
  icon,
  secondary = false,
  disabled = false,
  style,
}: {
  title: string;
  onPress: () => void;
  icon?: SymbolNames;
  secondary?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: secondary ? '#E5E8E2' : '#315A4D' }}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondaryButton : styles.primaryButton,
        disabled && styles.disabled,
        Platform.OS === 'ios' && pressed && styles.pressed,
        style,
      ]}>
      {icon ? <AppIcon name={icon} color={secondary ? palette.ink : palette.paper} size={16} /> : null}
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{title}</Text>
    </Pressable>
  );
}

export function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  onSubmitEditing,
  returnKeyType = 'done',
  ...inputProps
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  icon: SymbolNames;
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
  returnKeyType?: TextInputProps['returnKeyType'];
} & Pick<TextInputProps, 'autoCapitalize' | 'autoCorrect' | 'maxLength' | 'keyboardType'>) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldShell}>
        <AppIcon name={icon} color={palette.forestLight} size={18} />
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={palette.muted}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
          style={styles.fieldInput}
          {...inputProps}
        />
      </View>
    </View>
  );
}

export function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <Text style={[styles.eyebrow, light && styles.lightEyebrow]}>{children}</Text>;
}

export function IconButton({
  name,
  label,
  onPress,
  color = palette.ink,
  background = palette.paper,
  disabled = false,
}: {
  name: SymbolNames;
  label: string;
  onPress: () => void;
  color?: string;
  background?: string;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={6}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: palette.line }}
      style={({ pressed }) => [styles.iconButton, { backgroundColor: background }, disabled && styles.disabled, pressed && styles.pressed]}>
      <AppIcon name={name} color={color} size={18} />
    </Pressable>
  );
}

export function SectionHeading({
  title,
  detail,
}: {
  title: string;
  detail?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {detail ? <Text style={styles.sectionDetail}>{detail}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    borderRadius: radius.pill,
    paddingHorizontal: space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    overflow: 'hidden',
  },
  primaryButton: { backgroundColor: palette.forest },
  secondaryButton: { backgroundColor: palette.paper, borderWidth: 1, borderColor: palette.line },
  buttonText: { color: palette.paper, fontSize: 15, lineHeight: 20, fontWeight: '700', letterSpacing: 0.1 },
  secondaryButtonText: { color: palette.ink },
  disabled: { opacity: 0.48 },
  pressed: { opacity: 0.78 },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: palette.line,
    overflow: 'hidden',
  },
  eyebrow: { ...typography.eyebrow, color: palette.muted },
  lightEyebrow: { color: 'rgba(255,255,255,0.66)' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  sectionTitle: { ...typography.title, color: palette.ink },
  sectionDetail: { color: palette.muted, fontSize: 13, lineHeight: 18, fontWeight: '500' },
  fieldContainer: { gap: 8 },
  fieldLabel: { ...typography.eyebrow, color: palette.muted },
  fieldShell: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: palette.field,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: radius.sm,
    borderCurve: 'continuous',
    paddingHorizontal: 15,
  },
  fieldInput: { flex: 1, minHeight: 50, padding: 0, color: palette.ink, fontSize: 16, lineHeight: 22, fontWeight: '600' },
});
