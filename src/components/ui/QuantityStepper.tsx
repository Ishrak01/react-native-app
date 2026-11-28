import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { cx } from '@/lib/cx';
import { palette } from '@/constants/theme';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'md',
}: QuantityStepperProps) {
  const buttonSize = size === 'sm' ? 28 : 34;
  const iconSize = size === 'sm' ? 14 : 16;

  return (
    <View className="flex-row items-center gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        disabled={value <= min}
        onPress={() => onChange(Math.max(min, value - 1))}
        className={cx(
          'items-center justify-center rounded-full bg-canvas',
          value <= min && 'opacity-40',
        )}
        style={{ width: buttonSize, height: buttonSize }}
      >
        <Ionicons name="remove" size={iconSize} color={palette.ink} />
      </Pressable>
      <Text
        className={cx(
          'text-center font-bold text-ink',
          size === 'sm' ? 'w-6 text-xs' : 'w-8 text-sm',
        )}
      >
        {value}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        disabled={value >= max}
        onPress={() => onChange(Math.min(max, value + 1))}
        className={cx(
          'items-center justify-center rounded-full bg-primary-soft',
          value >= max && 'opacity-40',
        )}
        style={{ width: buttonSize, height: buttonSize }}
      >
        <Ionicons name="add" size={iconSize} color={palette.primaryDark} />
      </Pressable>
    </View>
  );
}
