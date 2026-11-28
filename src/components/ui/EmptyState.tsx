import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { palette } from '@/constants/theme';
import type { IconName } from '@/types/icons';

interface EmptyStateProps {
  icon: IconName;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="items-center rounded-[28px] border border-line bg-white px-6 py-10">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-primary-soft">
        <Ionicons name={icon} size={28} color={palette.primary} />
      </View>
      <Text className="mt-4 text-center text-lg font-extrabold text-ink">{title}</Text>
      <Text className="mt-1.5 max-w-[260px] text-center text-xs leading-5 text-muted">
        {description}
      </Text>
      {actionLabel && onAction ? (
        <Button
          label={actionLabel}
          onPress={onAction}
          size="sm"
          fullWidth={false}
          className="mt-5 px-6"
        />
      ) : null}
    </View>
  );
}
