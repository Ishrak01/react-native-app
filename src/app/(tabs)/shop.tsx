import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LocalizationSheet } from '@/components/localization/LocalizationSheet';
import { ProductCard } from '@/components/product/ProductCard';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { TAB_SCREEN_BOTTOM_PADDING } from '@/constants/config';
import { palette } from '@/constants/theme';
import { categories } from '@/data/categories';
import { useCatalog } from '@/hooks/useCatalog';
import { useLocalization } from '@/hooks/useLocalization';
import { cx } from '@/lib/cx';
import type { TranslationKey } from '@/i18n';
import type { CategoryId, Product } from '@/types/product';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';
type CategoryFilter = CategoryId | 'all';

const SORT_OPTIONS: { value: SortOption; labelKey: TranslationKey }[] = [
  { value: 'featured', labelKey: 'shop.sortFeatured' },
  { value: 'price-asc', labelKey: 'shop.sortPriceLow' },
  { value: 'price-desc', labelKey: 'shop.sortPriceHigh' },
  { value: 'rating', labelKey: 'shop.sortRating' },
];

export default function ShopScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const { t } = useLocalization();
  const { products, loading, refresh } = useCatalog();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const [sortOpen, setSortOpen] = useState(false);
  const [localizationOpen, setLocalizationOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  useEffect(() => {
    if (params.category && categories.some((item) => item.id === params.category)) {
      setSelectedCategory(params.category as CategoryId);
    }
  }, [params.category]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.categoryId === selectedCategory;
      const searchable = [
        product.title,
        product.brand,
        product.description,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();

      return matchesCategory && (!term || searchable.includes(term));
    });

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') {
        return a.priceBdt - b.priceBdt;
      }
      if (sort === 'price-desc') {
        return b.priceBdt - a.priceBdt;
      }
      if (sort === 'rating') {
        return b.rating - a.rating;
      }
      return Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating;
    });
  }, [products, query, selectedCategory, sort]);

  const openProduct = (product: Product) => {
    router.push({ pathname: '/product/[id]', params: { id: product.id } });
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: TAB_SCREEN_BOTTOM_PADDING,
          gap: 16,
        }}
        refreshControl={
          <RefreshControl
            refreshing={loading && products.length > 0}
            onRefresh={refresh}
            tintColor={palette.primary}
          />
        }
        renderItem={({ item }) => (
          <View style={{ width: '48%' }}>
            <ProductCard product={item} onPress={() => openProduct(item)} />
          </View>
        )}
        ListHeaderComponent={
          <View className="pt-2">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-3xl font-extrabold tracking-tight text-ink">
                  {t('shop.title')}
                </Text>
                <Text className="mt-0.5 text-[11px] text-muted">
                  {t('shop.subtitle', { count: products.length })}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('localization.title')}
                onPress={() => setLocalizationOpen(true)}
                className="h-10 w-10 items-center justify-center rounded-full border border-line bg-white"
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
              >
                <Ionicons name="globe-outline" size={18} color={palette.ink} />
              </Pressable>
            </View>

            <View className="mt-4 flex-row items-center gap-2 rounded-full border border-line bg-white px-4">
              <Ionicons name="search" size={17} color={palette.muted} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={t('common.searchPlaceholder')}
                placeholderTextColor={palette.muted}
                className="h-12 flex-1 text-[13px] text-ink"
                returnKeyType="search"
                autoCorrect={false}
              />
              {query.length > 0 ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  onPress={() => setQuery('')}
                  hitSlop={8}
                >
                  <Ionicons name="close-circle" size={17} color={palette.muted} />
                </Pressable>
              ) : null}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingTop: 14, gap: 8 }}
            >
              <Chip
                label={t('shop.all')}
                icon="apps"
                active={selectedCategory === 'all'}
                onPress={() => setSelectedCategory('all')}
              />
              {categories.map((category) => (
                <Chip
                  key={category.id}
                  label={category.name}
                  icon={category.icon}
                  active={selectedCategory === category.id}
                  onPress={() => setSelectedCategory(category.id)}
                />
              ))}
            </ScrollView>

            <View className="mt-4 flex-row items-center justify-between">
              <Text className="text-[11px] font-semibold text-muted">
                {t('shop.results', { count: filtered.length })}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setSortOpen(true)}
                className="flex-row items-center gap-1.5 rounded-full border border-line bg-white px-3 py-2"
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
              >
                <Ionicons name="swap-vertical" size={13} color={palette.ink} />
                <Text className="text-[10px] font-semibold text-ink">
                  {t('shop.sort')}
                </Text>
              </Pressable>
            </View>
          </View>
        }
        ListEmptyComponent={
          loading && products.length === 0 ? (
            <View className="items-center py-16">
              <ActivityIndicator color={palette.primary} />
            </View>
          ) : (
            <EmptyState
              icon="search-outline"
              title={t('shop.noResults')}
              description={t('shop.noResultsHint')}
              actionLabel={t('shop.all')}
              onAction={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
            />
          )
        }
      />

      <BottomSheet
        visible={sortOpen}
        onClose={() => setSortOpen(false)}
        title={t('shop.sort')}
      >
        <View className="gap-1">
          {SORT_OPTIONS.map((option) => {
            const active = sort === option.value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => {
                  setSort(option.value);
                  setSortOpen(false);
                }}
                className={cx(
                  'flex-row items-center justify-between rounded-2xl px-3 py-3.5',
                  active ? 'bg-primary-soft' : 'bg-transparent',
                )}
              >
                <Text
                  className={cx(
                    'text-sm',
                    active ? 'font-bold text-primary-dark' : 'font-medium text-ink',
                  )}
                >
                  {t(option.labelKey)}
                </Text>
                {active ? (
                  <Ionicons name="checkmark" size={17} color={palette.primary} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </BottomSheet>

      <LocalizationSheet
        visible={localizationOpen}
        onClose={() => setLocalizationOpen(false)}
      />
    </SafeAreaView>
  );
}
