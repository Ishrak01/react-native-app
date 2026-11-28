import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Share,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Rating } from '@/components/ui/Rating';
import { APP_CONFIG } from '@/constants/config';
import { palette } from '@/constants/theme';
import { useCart } from '@/hooks/useCart';
import { useCatalog } from '@/hooks/useCatalog';
import { useLocalization } from '@/hooks/useLocalization';
import { cx } from '@/lib/cx';

const IMAGE_HEIGHT = 390;

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { t, currency, formatPrice } = useLocalization();
  const { loading, getProduct } = useCatalog();
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const product = getProduct(id ?? '');

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showAdded = () => {
    setAdded(true);
    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => setAdded(false), 1800);
  };

  if (!product) {
    return (
      <View
        className="flex-1 px-5"
        style={{
          backgroundColor: palette.canvas,
          paddingTop: insets.top + 12,
        }}
      >
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator color={palette.primary} />
          </View>
        ) : (
          <EmptyState
            icon="cube-outline"
            title="Product not found"
            description="This product may have been removed or is no longer available."
            actionLabel={t('common.continue')}
            onAction={() => router.replace('/shop')}
          />
        )}
      </View>
    );
  }

  const outOfStock = product.stock <= 0;
  const discount = product.compareAtPriceBdt
    ? Math.round((1 - product.priceBdt / product.compareAtPriceBdt) * 100)
    : 0;

  const handleImageScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveImage(nextIndex);
  };

  const handleAdd = () => {
    addItem(product.id);
    showAdded();
  };

  const handleBuyNow = () => {
    addItem(product.id);
    router.push('/checkout');
  };

  const handleShare = () => {
    Share.share({
      message: `${product.title} - ${formatPrice(product.priceBdt)} - ${APP_CONFIG.name}`,
    }).catch(() => undefined);
  };

  return (
    <View style={{ flex: 1, backgroundColor: palette.canvas }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 132 }}
      >
        <View className="relative bg-white" style={{ height: IMAGE_HEIGHT }}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={handleImageScroll}
          >
            {product.images.map((imageUrl) => (
              <Image
                key={imageUrl}
                source={imageUrl}
                contentFit="cover"
                transition={220}
                style={{ width, height: IMAGE_HEIGHT }}
              />
            ))}
          </ScrollView>

          <View
            className="absolute left-5 right-5 flex-row items-center justify-between"
            style={{ top: insets.top + 6 }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full bg-white/95"
              style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
            >
              <Ionicons name="chevron-back" size={18} color={palette.ink} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('product.share')}
              onPress={handleShare}
              className="h-10 w-10 items-center justify-center rounded-full bg-white/95"
              style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
            >
              <Ionicons name="share-outline" size={18} color={palette.ink} />
            </Pressable>
          </View>

          {product.images.length > 1 ? (
            <View className="absolute bottom-9 left-0 right-0 flex-row justify-center gap-1.5">
              {product.images.map((imageUrl, index) => (
                <View
                  key={imageUrl}
                  className={cx(
                    'h-1.5 rounded-full',
                    index === activeImage ? 'w-5 bg-white' : 'w-1.5 bg-white/60',
                  )}
                />
              ))}
            </View>
          ) : null}
        </View>

        <View className="-mt-6 rounded-t-[30px] bg-canvas px-5 pt-6">
          <View className="flex-row flex-wrap items-center gap-1.5">
            {product.badges.slice(0, 3).map((badge, index) => (
              <Badge
                key={badge}
                label={badge}
                tone={index === 0 ? 'green' : 'neutral'}
              />
            ))}
          </View>

          <Text className="mt-3 text-[10px] font-bold uppercase tracking-widest text-muted">
            {product.brand}
          </Text>
          <Text className="mt-1 text-[26px] font-extrabold leading-8 tracking-tight text-ink">
            {product.title}
          </Text>

          <View className="mt-2.5 flex-row items-center gap-3">
            <Rating rating={product.rating} count={product.reviewCount} />
            <Text className="text-[10px] text-muted">
              {product.reviewCount} {t('product.reviews')}
            </Text>
          </View>

          <View className="mt-4 flex-row flex-wrap items-baseline gap-2">
            <Text className="text-[28px] font-extrabold tracking-tight text-ink">
              {formatPrice(product.priceBdt)}
            </Text>
            {product.compareAtPriceBdt ? (
              <>
                <Text className="text-sm text-muted line-through">
                  {formatPrice(product.compareAtPriceBdt)}
                </Text>
                <Badge label={`-${discount}%`} tone="amber" />
              </>
            ) : null}
          </View>
          {currency.code !== 'BDT' ? (
            <Text className="mt-1 text-[10px] text-muted">
              {t('product.basePrice', {
                amount: new Intl.NumberFormat('en-US').format(product.priceBdt),
              })}
            </Text>
          ) : null}

          <View className="mt-3 flex-row flex-wrap items-center gap-2">
            <View className="flex-row items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <View
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: outOfStock
                    ? palette.danger
                    : product.stock <= 5
                      ? palette.amber
                      : palette.primary,
                }}
              />
              <Text className="text-[10px] font-semibold text-ink">
                {outOfStock
                  ? t('product.outOfStock')
                  : product.stock <= 5
                    ? t('product.lowStock', { count: product.stock })
                    : t('product.inStock', { count: product.stock })}
              </Text>
            </View>
            <View className="flex-row items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <Ionicons name="cube-outline" size={12} color={palette.primaryDark} />
              <Text className="text-[10px] font-semibold text-ink">
                {t('product.shipsIn', { days: product.shippingDays })}
              </Text>
            </View>
          </View>

          <View className="mt-5 rounded-3xl border border-line bg-white p-4">
            <Text className="text-[10px] font-bold uppercase tracking-widest text-muted">
              {t('product.soldBy')}
            </Text>
            <View className="mt-2 flex-row items-center gap-3">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-primary-soft">
                <Ionicons
                  name="storefront-outline"
                  size={20}
                  color={palette.primaryDark}
                />
              </View>
              <View className="flex-1">
                <Text className="text-sm font-bold text-ink">
                  {product.supplier.name}
                </Text>
                <Text className="mt-0.5 text-[10px] text-muted">
                  {t('product.supplierCountry', {
                    country: product.supplier.country,
                  })}
                </Text>
              </View>
              {product.supplier.verified ? (
                <View className="flex-row items-center gap-1 rounded-full bg-primary-soft px-2 py-1">
                  <Ionicons
                    name="shield-checkmark"
                    size={11}
                    color={palette.primaryDark}
                  />
                  <Text className="text-[9px] font-bold text-primary-dark">
                    {t('product.verifiedSupplier')}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>

          <View className="mt-6">
            <Text className="text-base font-extrabold text-ink">
              {t('product.description')}
            </Text>
            <Text className="mt-2 text-xs leading-5 text-muted">
              {product.description}
            </Text>
          </View>

          <View className="mt-6">
            <Text className="text-base font-extrabold text-ink">
              {t('product.highlights')}
            </Text>
            <View className="mt-2.5 gap-2">
              {product.highlights.map((highlight) => (
                <View key={highlight} className="flex-row items-start gap-2">
                  <View className="mt-0.5 h-4 w-4 items-center justify-center rounded-full bg-primary-soft">
                    <Ionicons
                      name="checkmark"
                      size={10}
                      color={palette.primaryDark}
                    />
                  </View>
                  <Text className="flex-1 text-xs leading-5 text-ink">
                    {highlight}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mt-6 rounded-3xl border border-line bg-white p-4">
            <Text className="text-base font-extrabold text-ink">
              {t('product.specifications')}
            </Text>
            <View className="mt-2">
              {product.specs.map((spec, index) => (
                <View
                  key={spec.label}
                  className={cx(
                    'flex-row items-center justify-between gap-3 py-2.5',
                    index !== product.specs.length - 1 && 'border-b border-line',
                  )}
                >
                  <Text className="text-[11px] text-muted">{spec.label}</Text>
                  <Text className="flex-1 text-right text-[11px] font-semibold text-ink">
                    {spec.value}
                  </Text>
                </View>
              ))}
            </View>
          </View>

        </View>
      </ScrollView>

      {added ? (
        <View
          className="absolute left-0 right-0 items-center"
          style={{ bottom: insets.bottom + 88 }}
        >
          <View className="flex-row items-center gap-1.5 rounded-full bg-ink px-3.5 py-2">
            <Ionicons name="checkmark-circle" size={14} color={palette.white} />
            <Text className="text-[11px] font-semibold text-white">
              {t('product.addedToCart')}
            </Text>
          </View>
        </View>
      ) : null}

      <View
        className="absolute bottom-0 left-0 right-0 border-t border-line bg-white px-5 pt-3"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        <View className="flex-row gap-2.5">
          <Button
            label={t('common.addToCart')}
            variant="outline"
            className="flex-1"
            fullWidth={false}
            disabled={outOfStock}
            onPress={handleAdd}
          />
          <Button
            label={t('common.buyNow')}
            className="flex-1"
            fullWidth={false}
            disabled={outOfStock}
            onPress={handleBuyNow}
          />
        </View>
      </View>
    </View>
  );
}
