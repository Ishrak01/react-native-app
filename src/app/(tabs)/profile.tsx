import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LocalizationSheet } from '@/components/localization/LocalizationSheet';
import { TAB_SCREEN_BOTTOM_PADDING, APP_CONFIG } from '@/constants/config';
import { palette } from '@/constants/theme';
import { demoUser } from '@/data/user';
import { useCart } from '@/hooks/useCart';
import { useLocalization } from '@/hooks/useLocalization';
import { useOrders } from '@/hooks/useOrders';
import { formatDate } from '@/lib/format';
import { openSupportChat } from '@/lib/whatsapp';
import { cx } from '@/lib/cx';
import type { IconName } from '@/types/icons';

interface SettingRowProps {
  icon: IconName;
  label: string;
  value: string;
  onPress?: () => void;
  last?: boolean;
}

function SettingRow({ icon, label, value, onPress, last }: SettingRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={!onPress}
      className={cx(
        'flex-row items-center gap-3 py-3.5',
        !last && 'border-b border-line',
      )}
      style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
    >
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-primary-soft">
        <Ionicons name={icon} size={16} color={palette.primaryDark} />
      </View>
      <Text className="flex-1 text-xs font-semibold text-ink">{label}</Text>
      <Text className="max-w-[45%] text-right text-[11px] text-muted" numberOfLines={1}>
        {value}
      </Text>
      {onPress ? (
        <Ionicons name="chevron-forward" size={14} color={palette.muted} />
      ) : null}
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const { t, country, currency, language, rate, rates, ratesUpdatedAt } =
    useLocalization();
  const { itemCount } = useCart();
  const { orders } = useOrders();
  const [localizationOpen, setLocalizationOpen] = useState(false);

  const inverseRate =
    currency.code === 'BDT' ? 1 / rates.USD : 1 / rate;
  const rateLabel =
    currency.code === 'BDT'
      ? `1 USD = ৳${inverseRate.toFixed(2)}`
      : `1 ${currency.code} = ৳${inverseRate.toFixed(2)}`;

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 8,
          paddingBottom: TAB_SCREEN_BOTTOM_PADDING,
        }}
      >
        <Text className="text-3xl font-extrabold tracking-tight text-ink">
          {t('profile.title')}
        </Text>

        <LinearGradient
          colors={['#228B22', '#14562A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 28, padding: 20, marginTop: 16 }}
        >
          <View className="flex-row items-center gap-3">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-white/20">
              <Text className="text-lg font-extrabold text-white">
                {demoUser.initials}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="text-lg font-extrabold text-white">
                {demoUser.fullName}
              </Text>
              <Text className="mt-0.5 text-[11px] text-white/70">
                {demoUser.email}
              </Text>
            </View>
            <View className="rounded-full bg-white/20 px-2.5 py-1">
              <Text className="text-[9px] font-bold text-white">
                {t('profile.demoAccount')}
              </Text>
            </View>
          </View>
          <View className="mt-3 flex-row items-center gap-1.5">
            <Ionicons name="calendar-outline" size={11} color="rgba(255,255,255,0.7)" />
            <Text className="text-[10px] text-white/70">
              {t('profile.memberSince', {
                date: formatDate(demoUser.memberSince, language.locale),
              })}
            </Text>
          </View>
        </LinearGradient>

        <View className="mt-3 flex-row gap-2.5">
          <View className="flex-1 items-center rounded-2xl border border-line bg-white py-3">
            <Text className="text-lg font-extrabold text-ink">
              {orders.length}
            </Text>
            <Text className="mt-0.5 text-[9px] font-semibold text-muted">
              {t('profile.orders')}
            </Text>
          </View>
          <View className="flex-1 items-center rounded-2xl border border-line bg-white py-3">
            <Text className="text-lg font-extrabold text-ink">{itemCount}</Text>
            <Text className="mt-0.5 text-[9px] font-semibold text-muted">
              {t('profile.inCart')}
            </Text>
          </View>
          <View className="flex-1 items-center rounded-2xl border border-line bg-white py-3">
            <Text className="text-lg font-extrabold text-ink">
              {currency.code}
            </Text>
            <Text className="mt-0.5 text-[9px] font-semibold text-muted">
              {t('profile.currency')}
            </Text>
          </View>
        </View>

        <Text className="mb-2 mt-6 text-[10px] font-bold uppercase tracking-widest text-muted">
          {t('profile.preferences')}
        </Text>
        <View className="rounded-3xl border border-line bg-white px-4">
          <SettingRow
            icon="language-outline"
            label={t('common.language')}
            value={language.nativeName}
            onPress={() => setLocalizationOpen(true)}
          />
          <SettingRow
            icon="cash-outline"
            label={t('common.currency')}
            value={`${currency.code} · ${currency.name}`}
            onPress={() => setLocalizationOpen(true)}
          />
          <SettingRow
            icon="globe-outline"
            label={t('common.country')}
            value={`${country.code} · ${country.name}`}
            onPress={() => setLocalizationOpen(true)}
            last
          />
        </View>

        <Text className="mb-2 mt-6 text-[10px] font-bold uppercase tracking-widest text-muted">
          {t('orders.title')}
        </Text>
        <View className="rounded-3xl border border-line bg-white px-4">
          <SettingRow
            icon="receipt-outline"
            label={t('profile.ordersRow')}
            value={t('orders.items', { count: orders.length })}
            onPress={() => router.push('/orders')}
            last
          />
        </View>

        <View className="mt-6 rounded-3xl border border-line bg-white p-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#E7F9EE]">
              <Ionicons
                name="logo-whatsapp"
                size={20}
                color={palette.whatsapp}
              />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-extrabold text-ink">
                {t('profile.support')}
              </Text>
              <Text className="mt-0.5 text-[10px] leading-4 text-muted">
                {t('profile.supportHint')}
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => void openSupportChat()}
            className="mt-3 flex-row items-center justify-center gap-2 rounded-full border border-line bg-white py-2.5"
            style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
          >
            <Ionicons
              name="logo-whatsapp"
              size={15}
              color={palette.whatsapp}
            />
            <Text className="text-[11px] font-semibold text-ink">
              {t('profile.chatWhatsApp')}
            </Text>
          </Pressable>
        </View>

        <Text className="mb-2 mt-6 text-[10px] font-bold uppercase tracking-widest text-muted">
          {t('profile.about')}
        </Text>
        <View className="rounded-3xl border border-line bg-white px-4">
          <SettingRow
            icon="sparkles-outline"
            label={t('profile.catalog')}
            value={APP_CONFIG.demoMode ? 'AI pipeline · demo' : 'AI pipeline'}
          />
          <SettingRow
            icon="card-outline"
            label={t('profile.paymentRules')}
            value={t('profile.paymentRulesHint')}
          />
          <SettingRow
            icon="trending-up-outline"
            label={t('profile.rates')}
            value={rateLabel}
          />
          <SettingRow
            icon="information-circle-outline"
            label={t('profile.version')}
            value={APP_CONFIG.version}
            last
          />
        </View>
        <Text className="mt-2 px-1 text-[9px] text-muted">
          {t('profile.ratesUpdated', {
            date: formatDate(ratesUpdatedAt, language.locale),
          })}
        </Text>

        <Text className="mt-6 text-center text-[10px] text-muted">
          {t('profile.madeFor')} · {APP_CONFIG.name}
        </Text>
      </ScrollView>

      <LocalizationSheet
        visible={localizationOpen}
        onClose={() => setLocalizationOpen(false)}
      />
    </SafeAreaView>
  );
}
