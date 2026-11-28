import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { cx } from '@/lib/cx';
import { palette } from '@/constants/theme';

interface RatingProps {
  rating: number;
  count?: number;
  compact?: boolean;
  className?: string;
}

export function Rating({ rating, count, compact = false, className }: RatingProps) {
  return (
    <View className={cx('flex-row items-center gap-1', className)}>
      <Ionicons name="star" size={compact ? 11 : 14} color={palette.amber} />
      <Text
        className={cx(
          'font-semibold text-ink',
          compact ? 'text-[10px]' : 'text-xs',
        )}
      >
        {rating.toFixed(1)}
      </Text>
      {typeof count === 'number' ? (
        <Text className={cx('text-muted', compact ? 'text-[10px]' : 'text-xs')}>
          ({count})
        </Text>
      ) : null}
    </View>
  );
}
