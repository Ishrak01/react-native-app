import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { Badge } from '@/components/ui/Badge';
import { palette } from '@/constants/theme';
import { useLocalization } from '@/hooks/useLocalization';
import { cx } from '@/lib/cx';
import {
  PAYMENT_DESCRIPTION_KEY,
  PAYMENT_NAME_KEY,
} from '@/lib/paymentLabels';
import type { PaymentMethod } from '@/types/order';

interface PaymentMethodCardProps {
  method: PaymentMethod;
  selected: boolean;
  onPress: () => void;
}

export function PaymentMethodCard({
  method,
  selected,
  onPress,
}: PaymentMethodCardProps) {
  const { t } = useLocalization();
  const isWhatsApp = method.id === 'whatsapp';

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={cx(
        'flex-row items-center gap-3 rounded-2xl border p-3.5',
        selected ? 'border-primary bg-primary-soft' : 'border-line bg-white',
      )}
      style={({ pressed }) => (pressed ? { opacity: 0.82 } : undefined)}
    >
      <View
        className="h-11 w-11 items-center justify-center rounded-2xl"
        style={{ backgroundColor: isWhatsApp ? '#E7F9EE' : palette.canvas }}
      >
        <Ionicons
          name={method.icon}
          size={20}
          color={isWhatsApp ? palette.whatsapp : palette.primaryDark}
        />
      </View>
      <View className="flex-1">
        <View className="flex-row items-center gap-1.5">
          <Text className="text-sm font-bold text-ink">{t(PAYMENT_NAME_KEY[method.id])}</Text>
          {method.tag ? (
            <Badge
              label={t(
                method.tag === 'Bangladesh' ? 'payment.bangladesh' : 'payment.direct',
              )}
              tone={isWhatsApp ? 'green' : 'neutral'}
            />
          ) : null}
        </View>
        <Text className="mt-0.5 text-[11px] leading-4 text-muted">
          {t(PAYMENT_DESCRIPTION_KEY[method.id])}
        </Text>
      </View>
      <View
        className={cx(
          'h-5 w-5 items-center justify-center rounded-full border',
          selected ? 'border-primary bg-primary' : 'border-line bg-white',
        )}
      >
        {selected ? <Ionicons name="checkmark" size={12} color={palette.white} /> : null}
      </View>
    </Pressable>
  );
}
