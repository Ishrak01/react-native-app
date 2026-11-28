import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OrderCard } from '@/components/order/OrderCard';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { TAB_SCREEN_BOTTOM_PADDING } from '@/constants/config';
import { palette } from '@/constants/theme';
import { useLocalization } from '@/hooks/useLocalization';
import { useOrders } from '@/hooks/useOrders';

type OrderFilter = 'all' | 'active' | 'delivered';

export default function OrdersScreen() {
  const router = useRouter();
  const { t } = useLocalization();
  const { orders, hydrated } = useOrders();
  const [filter, setFilter] = useState<OrderFilter>('all');

  const visibleOrders = useMemo(() => {
    const sorted = [...orders].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    if (filter === 'active') {
      return sorted.filter(
        (order) => order.status !== 'delivered' && order.status !== 'cancelled',
      );
    }
    if (filter === 'delivered') {
      return sorted.filter((order) => order.status === 'delivered');
    }

    return sorted;
  }, [orders, filter]);

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <View className="px-5 pt-2">
        <Text className="text-3xl font-extrabold tracking-tight text-ink">
          {t('orders.title')}
        </Text>
        <Text className="mt-0.5 text-[11px] text-muted">
          {t('orders.subtitle')}
        </Text>
      </View>

      <View className="mt-4 flex-row gap-2 px-5">
        <Chip
          label={t('orders.all')}
          active={filter === 'all'}
          onPress={() => setFilter('all')}
        />
        <Chip
          label={t('orders.active')}
          active={filter === 'active'}
          onPress={() => setFilter('active')}
        />
        <Chip
          label={t('orders.delivered')}
          active={filter === 'delivered'}
          onPress={() => setFilter('delivered')}
        />
      </View>

      {!hydrated ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={palette.primary} />
        </View>
      ) : visibleOrders.length === 0 ? (
        <View className="px-5 pt-5">
          <EmptyState
            icon="receipt-outline"
            title={t('orders.empty')}
            description={t('orders.emptyHint')}
            actionLabel={t('cart.startShopping')}
            onAction={() => router.push('/shop')}
          />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: TAB_SCREEN_BOTTOM_PADDING,
            gap: 12,
          }}
        >
          {visibleOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPress={() =>
                router.push({ pathname: '/order/[id]', params: { id: order.id } })
              }
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
