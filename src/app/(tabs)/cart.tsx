import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import {
  APP_CONFIG,
  TAB_SCREEN_BOTTOM_PADDING,
} from '@/constants/config';
import { palette } from '@/constants/theme';
import { useCart } from '@/hooks/useCart';
import { useLocalization } from '@/hooks/useLocalization';
import { getShippingBdt } from '@/lib/pricing';

export default function CartScreen() {
  const router = useRouter();
  const { t, formatPrice, currency } = useLocalization();
  const {
    items,
    itemCount,
    subtotalBdt,
    hydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const shippingBdt = getShippingBdt(subtotalBdt);
  const totalBdt = subtotalBdt + shippingBdt;
  const remainingForFreeShipping = Math.max(
    APP_CONFIG.freeShippingThresholdBdt - subtotalBdt,
    0,
  );
  const shippingProgress = Math.min(
    subtotalBdt / APP_CONFIG.freeShippingThresholdBdt,
    1,
  );

  const handleClear = () => {
    Alert.alert(t('cart.clear'), t('cart.clearConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('cart.clear'), style: 'destructive', onPress: clearCart },
    ]);
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <View className="flex-row items-end justify-between px-5 pb-3 pt-2">
        <View>
          <Text className="text-3xl font-extrabold tracking-tight text-ink">
            {t('cart.title')}
          </Text>
          <Text className="mt-0.5 text-[11px] text-muted">
            {t('cart.items', { count: itemCount })}
          </Text>
        </View>
        {items.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            onPress={handleClear}
            className="pb-1"
            style={({ pressed }) => (pressed ? { opacity: 0.6 } : undefined)}
          >
            <Text className="text-[11px] font-semibold text-danger">
              {t('cart.clear')}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {!hydrated ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={palette.primary} />
        </View>
      ) : items.length === 0 ? (
        <View className="px-5 pt-4">
          <EmptyState
            icon="bag-handle-outline"
            title={t('cart.empty')}
            description={t('cart.emptyHint')}
            actionLabel={t('cart.startShopping')}
            onAction={() => router.push('/shop')}
          />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: TAB_SCREEN_BOTTOM_PADDING,
          }}
        >
          <View className="mt-2 rounded-2xl border border-line bg-white p-4">
            <View className="flex-row items-center gap-2">
              <Ionicons
                name={remainingForFreeShipping === 0 ? 'rocket-outline' : 'cube-outline'}
                size={15}
                color={palette.primaryDark}
              />
              <Text className="flex-1 text-[11px] font-semibold text-ink">
                {remainingForFreeShipping === 0
                  ? t('cart.freeShippingUnlocked')
                  : t('cart.freeShippingRemaining', {
                      amount: formatPrice(remainingForFreeShipping),
                    })}
              </Text>
            </View>
            <View className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-canvas">
              <View
                className="h-full rounded-full bg-primary"
                style={{ width: `${shippingProgress * 100}%` }}
              />
            </View>
          </View>

          <View className="mt-4 gap-3">
            {items.map(({ product, quantity }) => (
              <View
                key={product.id}
                className="rounded-3xl border border-line bg-white p-3"
              >
                <View className="flex-row gap-3">
                  <Pressable
                    accessibilityRole="button"
                    onPress={() =>
                      router.push({
                        pathname: '/product/[id]',
                        params: { id: product.id },
                      })
                    }
                    className="h-[84px] w-[84px] overflow-hidden rounded-2xl bg-canvas"
                  >
                    <Image
                      source={product.images[0]}
                      contentFit="cover"
                      transition={180}
                      style={{ width: '100%', height: '100%' }}
                    />
                  </Pressable>
                  <View className="flex-1">
                    <Text className="text-[9px] font-bold uppercase tracking-wider text-muted">
                      {product.brand}
                    </Text>
                    <Text
                      className="mt-0.5 text-[13px] font-semibold leading-[17px] text-ink"
                      numberOfLines={2}
                    >
                      {product.title}
                    </Text>
                    <Text className="mt-1 text-sm font-extrabold text-ink">
                      {formatPrice(product.priceBdt)}
                    </Text>
                    <View className="mt-2 flex-row items-center justify-between">
                      <QuantityStepper
                        size="sm"
                        value={quantity}
                        max={product.stock}
                        onChange={(next) => updateQuantity(product.id, next)}
                      />
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={t('common.remove')}
                        onPress={() => removeItem(product.id)}
                        hitSlop={8}
                        className="h-7 w-7 items-center justify-center rounded-full bg-canvas"
                        style={({ pressed }) =>
                          pressed ? { opacity: 0.6 } : undefined
                        }
                      >
                        <Ionicons
                          name="trash-outline"
                          size={14}
                          color={palette.danger}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <View className="mt-5 rounded-3xl border border-line bg-white p-5">
            <Text className="text-base font-extrabold text-ink">
              {t('cart.summary')}
            </Text>
            <View className="mt-3 gap-2.5">
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-muted">{t('common.subtotal')}</Text>
                <Text className="text-xs font-semibold text-ink">
                  {formatPrice(subtotalBdt)}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-xs text-muted">{t('common.shipping')}</Text>
                <Text
                  className="text-xs font-semibold"
                  style={{ color: shippingBdt === 0 ? palette.primary : palette.ink }}
                >
                  {shippingBdt === 0 ? t('common.free') : formatPrice(shippingBdt)}
                </Text>
              </View>
            </View>
            <View className="mt-3 flex-row items-center justify-between border-t border-line pt-3">
              <Text className="text-sm font-bold text-ink">{t('common.total')}</Text>
              <View className="items-end">
                <Text className="text-xl font-extrabold tracking-tight text-ink">
                  {formatPrice(totalBdt)}
                </Text>
                <Text className="text-[9px] text-muted">{currency.code}</Text>
              </View>
            </View>
          </View>

          <View className="mt-4 gap-2.5">
            <Button
              label={t('cart.checkout')}
              icon={<Ionicons name="arrow-forward" size={16} color={palette.white} />}
              onPress={() => router.push('/checkout')}
            />
            <Button
              label={t('cart.whatsappOrder')}
              variant="outline"
              icon={
                <Ionicons name="logo-whatsapp" size={17} color={palette.whatsapp} />
              }
              onPress={() =>
                router.push({ pathname: '/checkout', params: { method: 'whatsapp' } })
              }
            />
            <View className="mt-1 flex-row items-center justify-center gap-1.5">
              <Ionicons
                name="lock-closed-outline"
                size={11}
                color={palette.muted}
              />
              <Text className="text-[10px] text-muted">{t('cart.secureNote')}</Text>
            </View>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
