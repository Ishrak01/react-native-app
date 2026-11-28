import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import { Badge } from '@/components/ui/Badge';
import { cardShadow, palette } from '@/constants/theme';
import { useLocalization } from '@/hooks/useLocalization';
import { formatDate, formatMoney } from '@/lib/format';
import {
  ORDER_STATUS_KEY,
  ORDER_STATUS_TONE,
  PAYMENT_STATUS_KEY,
  PAYMENT_STATUS_TONE,
} from '@/lib/orderStatus';
import type { Order } from '@/types/order';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export function OrderCard({ order, onPress }: OrderCardProps) {
  const { t, language } = useLocalization();
  const extraItems = order.items.length - 3;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={order.id}
      onPress={onPress}
      className="rounded-3xl border border-line bg-white p-4"
      style={({ pressed }) => [
        cardShadow,
        pressed ? { opacity: 0.9 } : undefined,
      ]}
    >
      <View className="flex-row items-center justify-between gap-2">
        <View className="flex-1">
          <Text className="text-[11px] font-bold text-ink">{order.id}</Text>
          <Text className="mt-0.5 text-[10px] text-muted">
            {t('orders.placedOn', {
              date: formatDate(order.createdAt, language.locale),
            })}
          </Text>
        </View>
        <Badge
          label={t(ORDER_STATUS_KEY[order.status])}
          tone={ORDER_STATUS_TONE[order.status]}
        />
      </View>

      <View className="mt-3 flex-row items-center gap-2">
        <View className="flex-row">
          {order.items.slice(0, 3).map((item, index) => (
            <View
              key={item.productId}
              className="h-12 w-12 overflow-hidden rounded-xl border-2 border-white bg-canvas"
              style={{ marginLeft: index === 0 ? 0 : -10 }}
            >
              <Image
                source={item.image}
                contentFit="cover"
                style={{ width: '100%', height: '100%' }}
              />
            </View>
          ))}
        </View>
        <View className="flex-1">
          <Text className="text-[11px] font-semibold text-ink">
            {t('orders.items', {
              count: order.items.reduce((total, item) => total + item.quantity, 0),
            })}
          </Text>
          {extraItems > 0 ? (
            <Text className="text-[10px] text-muted">+{extraItems} more</Text>
          ) : null}
        </View>
        <View className="items-end">
          <Text className="text-[9px] uppercase tracking-wide text-muted">
            {t('orders.total')}
          </Text>
          <Text className="text-base font-extrabold text-ink">
            {formatMoney(order.totalBdt * order.exchangeRate, order.currency)}
          </Text>
        </View>
      </View>

      <View className="mt-3 flex-row items-center justify-between border-t border-line pt-3">
        <View className="flex-row items-center gap-1.5">
          <Badge
            label={t(PAYMENT_STATUS_KEY[order.paymentStatus])}
            tone={PAYMENT_STATUS_TONE[order.paymentStatus]}
          />
        </View>
        <View className="flex-row items-center gap-0.5">
          <Text className="text-[11px] font-semibold text-primary">
            {t('orders.viewDetails')}
          </Text>
          <Ionicons name="chevron-forward" size={12} color={palette.primary} />
        </View>
      </View>
    </Pressable>
  );
}
