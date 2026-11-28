import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { palette } from '@/constants/theme';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  return (
    <View className="flex-row items-end justify-between gap-3">
      <View className="flex-1">
        <Text className="text-lg font-extrabold tracking-tight text-ink">{title}</Text>
        {subtitle ? (
          <Text className="mt-0.5 text-[11px] leading-4 text-muted">{subtitle}</Text>
        ) : null}
      </View>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          onPress={onAction}
          className="flex-row items-center gap-0.5 pb-0.5"
          style={({ pressed }) => (pressed ? { opacity: 0.6 } : undefined)}
        >
          <Text className="text-[11px] font-bold text-primary">{actionLabel}</Text>
          <Ionicons name="chevron-forward" size={12} color={palette.primary} />
        </Pressable>
      ) : null}
    </View>
  );
}
