import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text } from 'react-native';
import { cx } from '@/lib/cx';
import { palette } from '@/constants/theme';
import type { IconName } from '@/types/icons';

interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: IconName;
  className?: string;
}

export function Chip({ label, active = false, onPress, icon, className }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      className={cx(
        'flex-row items-center gap-1.5 rounded-full border px-3.5 py-2',
        active ? 'border-primary bg-primary' : 'border-line bg-white',
        className,
      )}
      style={({ pressed }) => (pressed ? { opacity: 0.8 } : undefined)}
    >
      {icon ? (
        <Ionicons name={icon} size={13} color={active ? palette.white : palette.muted} />
      ) : null}
      <Text
        className={cx(
          'text-[11px] font-semibold',
          active ? 'text-white' : 'text-ink',
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
