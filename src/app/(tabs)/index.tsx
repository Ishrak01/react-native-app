import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LocalizationSheet } from '@/components/localization/LocalizationSheet';
import { ProductCard, ProductMiniCard } from '@/components/product/ProductCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { APP_CONFIG, TAB_SCREEN_BOTTOM_PADDING } from '@/constants/config';
import { palette } from '@/constants/theme';
import { categories } from '@/data/categories';
import { useCatalog } from '@/hooks/useCatalog';
import { useLocalization } from '@/hooks/useLocalization';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80';

export default function HomeScreen() {
  const router = useRouter();
  const { t, country, currency } = useLocalization();
  const { products, loading } = useCatalog();
  const [localizationOpen, setLocalizationOpen] = useState(false);

  const trending = products.filter((product) => product.isTrending).slice(0, 6);
  const featured = products.filter((product) => product.isFeatured).slice(0, 6);

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: TAB_SCREEN_BOTTOM_PADDING }}
      >
        <View className="flex-row items-center justify-between px-5 pt-2">
          <View className="flex-row items-center gap-2.5">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Ionicons name="earth" size={20} color={palette.white} />
            </View>
            <View>
              <Text className="text-[17px] font-extrabold tracking-tight text-ink">
                {APP_CONFIG.name}
              </Text>
              <Text className="text-[10px] font-medium text-muted">
                {t('home.tagline')}
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('localization.title')}
            onPress={() => setLocalizationOpen(true)}
            className="flex-row items-center gap-1.5 rounded-full border border-line bg-white px-3 py-2"
            style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
          >
            <Text className="text-[10px] font-extrabold text-ink">{country.code}</Text>
            <View className="h-3 w-px bg-line" />
            <Text className="text-[10px] font-semibold text-muted">
              {currency.code}
            </Text>
            <Ionicons name="chevron-down" size={12} color={palette.muted} />
          </Pressable>
        </View>

        <View className="mt-3 flex-row items-center gap-1.5 px-5">
          <Ionicons name="location-outline" size={13} color={palette.primary} />
          <Text className="text-[11px] text-muted">{t('home.deliverTo')}</Text>
          <Text className="text-[11px] font-semibold text-ink">{country.name}</Text>
        </View>

        <View className="mt-4 px-5">
          <Text className="text-[10px] font-bold uppercase tracking-[2px] text-primary">
            {t('home.eyebrow')}
          </Text>
          <Text className="mt-1.5 text-[30px] font-extrabold leading-[34px] tracking-tight text-ink">
            {t('home.title')}
          </Text>
          <Text className="mt-2 text-xs leading-5 text-muted">
            {t('home.subtitle', { country: country.name })}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/shop')}
          className="mx-5 mt-4 flex-row items-center gap-2.5 rounded-full border border-line bg-white px-4 py-3.5"
          style={({ pressed }) => (pressed ? { opacity: 0.8 } : undefined)}
        >
          <Ionicons name="search" size={17} color={palette.muted} />
          <Text className="flex-1 text-xs text-muted">
            {t('common.searchPlaceholder')}
          </Text>
          <View className="h-7 w-7 items-center justify-center rounded-full bg-primary-soft">
            <Ionicons name="options-outline" size={14} color={palette.primaryDark} />
          </View>
        </Pressable>

        <View className="mx-5 mt-5 overflow-hidden rounded-[28px]" style={{ height: 196 }}>
          <Image
            source={HERO_IMAGE}
            contentFit="cover"
            transition={250}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
          <LinearGradient
            colors={['rgba(7, 29, 17, 0.08)', 'rgba(7, 29, 17, 0.86)']}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
          <View className="flex-1 justify-end p-5">
            <View className="flex-row items-center gap-1 self-start rounded-full bg-white/20 px-2.5 py-1">
              <Ionicons name="sparkles" size={11} color={palette.white} />
              <Text className="text-[9px] font-bold uppercase tracking-wider text-white">
                {t('home.heroBadge')}
              </Text>
            </View>
            <Text className="mt-2 max-w-[250px] text-xl font-extrabold leading-6 text-white">
              {t('home.heroTitle')}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/shop')}
              className="mt-3 flex-row items-center gap-1.5 self-start rounded-full bg-white px-3.5 py-2"
              style={({ pressed }) => (pressed ? { opacity: 0.8 } : undefined)}
            >
              <Text className="text-[11px] font-bold text-ink">
                {t('home.heroCta')}
              </Text>
              <Ionicons name="arrow-forward" size={12} color={palette.ink} />
            </Pressable>
          </View>
        </View>

        <View className="mt-7 px-5">
          <SectionHeader
            title={t('home.categories')}
            actionLabel={t('common.seeAll')}
            onAction={() => router.push('/shop')}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, gap: 12 }}
        >
          {categories.map((category) => (
            <Pressable
              key={category.id}
              accessibilityRole="button"
              onPress={() =>
                router.push({ pathname: '/shop', params: { category: category.id } })
              }
              className="w-[68px] items-center"
              style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
            >
              <View className="h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white">
                <Ionicons name={category.icon} size={22} color={palette.primaryDark} />
              </View>
              <Text
                className="mt-1.5 text-[10px] font-semibold text-ink"
                numberOfLines={1}
              >
                {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View className="mt-7 px-5">
          <SectionHeader
            title={t('home.trending')}
            subtitle={t('home.trendingSubtitle')}
            actionLabel={t('common.seeAll')}
            onAction={() => router.push('/shop')}
          />
        </View>
        {loading && products.length === 0 ? (
          <View className="items-center py-8">
            <ActivityIndicator color={palette.primary} />
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, gap: 12 }}
          >
            {trending.map((product) => (
              <ProductMiniCard
                key={product.id}
                product={product}
                onPress={() =>
                  router.push({ pathname: '/product/[id]', params: { id: product.id } })
                }
              />
            ))}
          </ScrollView>
        )}

        <View className="mt-7 px-5">
          <SectionHeader
            title={t('home.aiPicks')}
            subtitle={t('home.aiPicksSubtitle')}
            actionLabel={t('common.seeAll')}
            onAction={() => router.push('/shop')}
          />
          {loading && products.length === 0 ? (
            <View className="items-center py-10">
              <ActivityIndicator color={palette.primary} />
            </View>
          ) : (
            <View className="mt-3 flex-row flex-wrap justify-between gap-y-4">
              {featured.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  className="w-[48%]"
                  onPress={() =>
                    router.push({ pathname: '/product/[id]', params: { id: product.id } })
                  }
                />
              ))}
            </View>
          )}
        </View>

        <View className="mx-5 mt-8 flex-row justify-between rounded-3xl border border-line bg-white px-3 py-4">
          {[
            { icon: 'globe-outline' as const, label: t('home.trustShipping') },
            { icon: 'shield-checkmark-outline' as const, label: t('home.trustPayments') },
            { icon: 'logo-whatsapp' as const, label: t('home.trustSupport') },
          ].map((item) => (
            <View key={item.label} className="w-[32%] items-center gap-1.5">
              <Ionicons name={item.icon} size={18} color={palette.primary} />
              <Text className="text-center text-[9px] font-semibold leading-3 text-muted">
                {item.label}
              </Text>
            </View>
          ))}
        </View>

      </ScrollView>

      <LocalizationSheet
        visible={localizationOpen}
        onClose={() => setLocalizationOpen(false)}
      />
    </SafeAreaView>
  );
}
