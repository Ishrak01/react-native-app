import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import { Badge } from '@/components/ui/Badge';
import { Rating } from '@/components/ui/Rating';
import { cardShadow, palette } from '@/constants/theme';
import { useLocalization } from '@/hooks/useLocalization';
import { cx } from '@/lib/cx';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  className?: string;
}

export function ProductCard({ product, onPress, className }: ProductCardProps) {
  const { formatPrice } = useLocalization();
  const discount = product.compareAtPriceBdt
    ? Math.round((1 - product.priceBdt / product.compareAtPriceBdt) * 100)
    : 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={product.title}
      onPress={onPress}
      className={cx(
        'overflow-hidden rounded-3xl border border-line bg-white',
        className,
      )}
      style={({ pressed }) => [
        cardShadow,
        pressed ? { opacity: 0.9, transform: [{ scale: 0.99 }] } : undefined,
      ]}
    >
      <View className="relative aspect-square w-full bg-canvas">
        <Image
          source={product.images[0]}
          contentFit="cover"
          transition={200}
          style={{ width: '100%', height: '100%' }}
        />
        <View className="absolute left-2 top-2">
          <Badge label={product.badges[0] ?? 'AI verified'} tone="green" />
        </View>
        {discount > 0 ? (
          <View
            className="absolute right-2 top-2 rounded-full px-2 py-1"
            style={{ backgroundColor: 'rgba(18, 23, 20, 0.82)' }}
          >
            <Text className="text-[10px] font-bold text-white">-{discount}%</Text>
          </View>
        ) : null}
      </View>
      <View className="p-3">
        <Text className="text-[9px] font-bold uppercase tracking-wider text-muted">
          {product.brand}
        </Text>
        <Text
          className="mt-1 min-h-[34px] text-[13px] font-semibold leading-[17px] text-ink"
          numberOfLines={2}
        >
          {product.title}
        </Text>
        <Rating
          rating={product.rating}
          count={product.reviewCount}
          compact
          className="mt-1.5"
        />
        <View className="mt-2 flex-row items-baseline gap-1.5">
          <Text className="text-[15px] font-extrabold text-ink">
            {formatPrice(product.priceBdt)}
          </Text>
          {product.compareAtPriceBdt ? (
            <Text className="text-[10px] text-muted line-through">
              {formatPrice(product.compareAtPriceBdt)}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

interface ProductMiniCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductMiniCard({ product, onPress }: ProductMiniCardProps) {
  const { formatPrice } = useLocalization();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={product.title}
      onPress={onPress}
      className="w-[172px] overflow-hidden rounded-3xl border border-line bg-white p-2.5"
      style={({ pressed }) => [
        cardShadow,
        pressed ? { opacity: 0.9 } : undefined,
      ]}
    >
      <View className="relative h-[126px] w-full overflow-hidden rounded-2xl bg-canvas">
        <Image
          source={product.images[0]}
          contentFit="cover"
          transition={200}
          style={{ width: '100%', height: '100%' }}
        />
        <View className="absolute left-2 top-2">
          <Badge label={product.badges[0] ?? 'AI verified'} tone="green" />
        </View>
      </View>
      <Text className="mt-2.5 text-[9px] font-bold uppercase tracking-wider text-muted">
        {product.brand}
      </Text>
      <Text
        className="mt-0.5 min-h-[34px] text-[13px] font-semibold leading-[17px] text-ink"
        numberOfLines={2}
      >
        {product.title}
      </Text>
      <View className="mt-1.5 flex-row items-center justify-between">
        <Text className="text-sm font-extrabold text-ink">
          {formatPrice(product.priceBdt)}
        </Text>
        <View className="flex-row items-center gap-0.5">
          <Ionicons name="star" size={10} color={palette.amber} />
          <Text className="text-[10px] font-semibold text-muted">
            {product.rating.toFixed(1)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
