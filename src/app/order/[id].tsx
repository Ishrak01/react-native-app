import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { palette } from '@/constants/theme';
import { useLocalization } from '@/hooks/useLocalization';
import { useOrders } from '@/hooks/useOrders';
import { formatDate, formatMoney, formatRate } from '@/lib/format';
import {
  ORDER_STATUS_KEY,
  ORDER_STATUS_TONE,
  PAYMENT_STATUS_KEY,
  PAYMENT_STATUS_TONE,
  TIMELINE_DESCRIPTION_KEY,
  TIMELINE_LABEL_KEY,
} from '@/lib/orderStatus';
import { PAYMENT_NAME_KEY } from '@/lib/paymentLabels';
import { getPaymentMethod } from '@/lib/payments';
import { openSupportChat } from '@/lib/whatsapp';
import { cx } from '@/lib/cx';

export default function OrderDetailScreen() {
  const { id, new: isNewParam } = useLocalSearchParams<{ id: string; new?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t, language } = useLocalization();
  const { hydrated, getOrder } = useOrders();

  const order = getOrder(id ?? '');
  const isNew = isNewParam === '1';

  if (!order) {
    return (
      <SafeAreaView
        edges={['top']}
        style={{ flex: 1, backgroundColor: palette.canvas }}
      >
        {!hydrated ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator color={palette.primary} />
          </View>
        ) : (
          <View className="px-5 pt-4">
            <EmptyState
              icon="receipt-outline"
              title={t('orders.empty')}
              description={t('orders.emptyHint')}
              actionLabel={t('orders.title')}
              onAction={() => router.replace('/orders')}
            />
          </View>
        )}
      </SafeAreaView>
    );
  }

  const paymentMethod = getPaymentMethod(order.paymentMethod);
  const isWhatsAppOrder = order.paymentMethod === 'whatsapp';
  const displayTotal = formatMoney(
    order.totalBdt * order.exchangeRate,
    order.currency,
  );
  const itemCount = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const handleSupport = () => {
    void openSupportChat(
      `Hi GlobeCart team, I need help with order ${order.id}.`,
    );
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <ScreenHeader
        title={order.id}
        subtitle={t('orders.placedOn', {
          date: formatDate(order.createdAt, language.locale),
        })}
        onBack={() =>
          isNew ? router.replace('/orders') : router.back()
        }
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('orders.supportCta')}
            onPress={handleSupport}
            className="h-10 w-10 items-center justify-center rounded-full border border-line bg-white"
            style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
          >
            <Ionicons
              name="logo-whatsapp"
              size={18}
              color={palette.whatsapp}
            />
          </Pressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 32,
        }}
      >
        {isNew ? (
          <View className="overflow-hidden rounded-[28px] bg-primary p-5">
            <View className="h-11 w-11 items-center justify-center rounded-full bg-white/20">
              <Ionicons
                name={isWhatsAppOrder ? 'logo-whatsapp' : 'checkmark-circle'}
                size={24}
                color={palette.white}
              />
            </View>
            <Text className="mt-3 text-xl font-extrabold text-white">
              {isWhatsAppOrder
                ? t('orders.newSuccessTitleWhatsApp')
                : t('orders.newSuccessTitle')}
            </Text>
            <Text className="mt-1.5 text-xs leading-5 text-white/80">
              {isWhatsAppOrder
                ? t('orders.newSuccessSubtitleWhatsApp')
                : t('orders.newSuccessSubtitle')}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace('/')}
              className="mt-4 flex-row items-center gap-1.5 self-start rounded-full bg-white px-4 py-2"
              style={({ pressed }) => (pressed ? { opacity: 0.8 } : undefined)}
            >
              <Text className="text-[11px] font-bold text-primary-dark">
                {t('orders.continueShopping')}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={12}
                color={palette.primaryDark}
              />
            </Pressable>
          </View>
        ) : null}

        <View className={cx('rounded-3xl border border-line bg-white p-4', isNew ? 'mt-4' : 'mt-1')}>
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-extrabold text-ink">
              {t('orders.timeline')}
            </Text>
            <Badge
              label={t(ORDER_STATUS_KEY[order.status])}
              tone={ORDER_STATUS_TONE[order.status]}
            />
          </View>

          <View className="mt-4">
            {order.timeline.map((step, index) => (
              <View key={step.key} className="flex-row gap-3">
                <View className="items-center">
                  <View
                    className={cx(
                      'h-6 w-6 items-center justify-center rounded-full',
                      step.done ? 'bg-primary' : 'border border-line bg-canvas',
                    )}
                  >
                    {step.done ? (
                      <Ionicons
                        name="checkmark"
                        size={13}
                        color={palette.white}
                      />
                    ) : (
                      <View className="h-1.5 w-1.5 rounded-full bg-[#B7BDB6]" />
                    )}
                  </View>
                  {index < order.timeline.length - 1 ? (
                    <View
                      style={{
                        width: 2,
                        minHeight: 30,
                        marginVertical: 4,
                        backgroundColor: step.done
                          ? 'rgba(34, 139, 34, 0.25)'
                          : palette.line,
                      }}
                    />
                  ) : null}
                </View>
                <View className="flex-1 pb-3">
                  <Text
                    className={cx(
                      'text-xs font-bold',
                      step.done ? 'text-ink' : 'text-muted',
                    )}
                  >
                    {t(TIMELINE_LABEL_KEY[step.key])}
                  </Text>
                  <Text className="mt-0.5 text-[10px] leading-4 text-muted">
                    {t(TIMELINE_DESCRIPTION_KEY[step.key])}
                  </Text>
                  {step.date ? (
                    <Text className="mt-0.5 text-[9px] text-muted">
                      {formatDate(step.date, language.locale)}
                    </Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>

          {order.trackingNumber ? (
            <View className="mt-2 flex-row items-center gap-2 rounded-2xl bg-canvas px-3 py-2.5">
              <Ionicons
                name="cube-outline"
                size={14}
                color={palette.primaryDark}
              />
              <Text className="text-[10px] text-muted">{t('orders.tracking')}</Text>
              <Text className="flex-1 text-right text-[11px] font-bold text-ink">
                {order.trackingNumber}
              </Text>
            </View>
          ) : null}
        </View>

        <View className="mt-4 rounded-3xl border border-line bg-white p-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-extrabold text-ink">
              {t('orders.items', { count: itemCount })}
            </Text>
            <Text className="text-[10px] text-muted">{order.currency}</Text>
          </View>
          <View className="mt-3 gap-3">
            {order.items.map((item) => (
              <View key={item.productId} className="flex-row items-center gap-3">
                <View className="h-12 w-12 overflow-hidden rounded-xl bg-canvas">
                  <Image
                    source={item.image}
                    contentFit="cover"
                    style={{ width: '100%', height: '100%' }}
                  />
                </View>
                <View className="flex-1">
                  <Text
                    className="text-[11px] font-semibold text-ink"
                    numberOfLines={2}
                  >
                    {item.title}
                  </Text>
                  <Text className="mt-0.5 text-[10px] text-muted">
                    {item.quantity} ×{' '}
                    {formatMoney(
                      item.unitPriceBdt * order.exchangeRate,
                      order.currency,
                    )}
                  </Text>
                </View>
                <Text className="text-[11px] font-bold text-ink">
                  {formatMoney(
                    item.unitPriceBdt * item.quantity * order.exchangeRate,
                    order.currency,
                  )}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-4 rounded-3xl border border-line bg-white p-4">
          <Text className="text-base font-extrabold text-ink">
            {t('orders.delivery')}
          </Text>
          <View className="mt-3 gap-1.5">
            <Text className="text-xs font-bold text-ink">
              {order.address.fullName}
            </Text>
            <Text className="text-[11px] text-muted">{order.address.phone}</Text>
            {order.address.email ? (
              <Text className="text-[11px] text-muted">{order.address.email}</Text>
            ) : null}
            <Text className="text-[11px] leading-5 text-muted">
              {order.address.address}, {order.address.city}
              {order.address.postalCode ? ` ${order.address.postalCode}` : ''}
            </Text>
            <Text className="text-[11px] font-semibold text-ink">
              {order.address.country}
            </Text>
            {order.address.notes ? (
              <Text className="mt-1 rounded-xl bg-canvas p-2 text-[10px] leading-4 text-muted">
                {order.address.notes}
              </Text>
            ) : null}
          </View>
        </View>

        <View className="mt-4 rounded-3xl border border-line bg-white p-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-extrabold text-ink">
              {t('orders.payment')}
            </Text>
            <Badge
              label={t(PAYMENT_STATUS_KEY[order.paymentStatus])}
              tone={PAYMENT_STATUS_TONE[order.paymentStatus]}
            />
          </View>
          <View className="mt-3 flex-row items-center gap-2.5">
            <View
              className="h-9 w-9 items-center justify-center rounded-xl"
              style={{
                backgroundColor:
                  order.paymentMethod === 'whatsapp' ? '#E7F9EE' : palette.canvas,
              }}
            >
              <Ionicons
                name={paymentMethod.icon}
                size={17}
                color={
                  order.paymentMethod === 'whatsapp'
                    ? palette.whatsapp
                    : palette.primaryDark
                }
              />
            </View>
            <Text className="text-xs font-bold text-ink">
              {t(PAYMENT_NAME_KEY[order.paymentMethod])}
            </Text>
          </View>

          <View className="mt-3 gap-2 border-t border-line pt-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-xs text-muted">{t('common.subtotal')}</Text>
              <Text className="text-xs font-semibold text-ink">
                {formatMoney(
                  order.subtotalBdt * order.exchangeRate,
                  order.currency,
                )}
              </Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="text-xs text-muted">{t('common.shipping')}</Text>
              <Text className="text-xs font-semibold text-ink">
                {order.shippingBdt === 0
                  ? t('common.free')
                  : formatMoney(
                      order.shippingBdt * order.exchangeRate,
                      order.currency,
                    )}
              </Text>
            </View>
            <View className="mt-1 flex-row items-center justify-between border-t border-line pt-3">
              <Text className="text-sm font-bold text-ink">
                {t('orders.total')}
              </Text>
              <Text className="text-xl font-extrabold tracking-tight text-ink">
                {displayTotal}
              </Text>
            </View>
            {order.currency !== 'BDT' ? (
              <View className="mt-1 items-end">
                <Text className="text-[9px] text-muted">
                  {t('orders.rateLocked')} · 1 BDT ={' '}
                  {formatRate(order.exchangeRate)} {order.currency}
                </Text>
                <Text className="text-[9px] text-muted">
                  {t('orders.baseTotal', {
                    amount: formatMoney(order.totalBdt, 'BDT'),
                  })}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <View className="mt-4 rounded-3xl border border-line bg-white p-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#E7F9EE]">
              <Ionicons
                name="logo-whatsapp"
                size={20}
                color={palette.whatsapp}
              />
            </View>
            <View className="flex-1">
              <Text className="text-xs font-bold text-ink">
                {t('orders.support')}
              </Text>
              <Text className="mt-0.5 text-[10px] text-muted">
                {t('profile.supportHint')}
              </Text>
            </View>
          </View>
          <Button
            label={t('orders.supportCta')}
            variant="outline"
            size="sm"
            className="mt-3"
            icon={
              <Ionicons
                name="logo-whatsapp"
                size={15}
                color={palette.whatsapp}
              />
            }
            onPress={handleSupport}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
