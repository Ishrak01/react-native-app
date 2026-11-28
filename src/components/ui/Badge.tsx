import { Text, View } from 'react-native';
import { cx } from '@/lib/cx';
import type { BadgeTone } from '@/types/ui';

const toneStyles: Record<BadgeTone, { container: string; text: string }> = {
  green: { container: 'bg-primary-soft', text: 'text-primary-dark' },
  amber: { container: 'bg-[#FFF4E0]', text: 'text-[#A9660B]' },
  blue: { container: 'bg-[#E8F0FE]', text: 'text-[#1A56B0]' },
  neutral: { container: 'bg-[#EEF0ED]', text: 'text-muted' },
  red: { container: 'bg-[#FDECEC]', text: 'text-danger' },
};

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ label, tone = 'neutral', className }: BadgeProps) {
  const styles = toneStyles[tone];

  return (
    <View className={cx('rounded-full px-2.5 py-1', styles.container, className)}>
      <Text className={cx('text-[10px] font-bold', styles.text)}>{label}</Text>
    </View>
  );
}
