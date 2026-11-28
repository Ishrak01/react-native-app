import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { currencies } from '@/data/currencies';
import { countries } from '@/data/countries';
import { languages } from '@/data/languages';
import { palette } from '@/constants/theme';
import { useLocalization } from '@/hooks/useLocalization';
import { cx } from '@/lib/cx';

interface LocalizationSheetProps {
  visible: boolean;
  onClose: () => void;
}

export function LocalizationSheet({ visible, onClose }: LocalizationSheetProps) {
  const {
    country,
    currency,
    language,
    setCountry,
    setCurrency,
    setLanguage,
    t,
  } = useLocalization();

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={t('localization.title')}
      subtitle={t('localization.subtitle')}
      footer={<Button label={t('common.done')} onPress={onClose} />}
    >
      <Text className="text-[10px] font-bold uppercase tracking-widest text-muted">
        {t('localization.countrySection')}
      </Text>
      <Text className="mt-1 text-[11px] leading-4 text-muted">
        {t('localization.countryHint')}
      </Text>
      <View className="mt-3 flex-row flex-wrap gap-2">
        {countries.map((item) => {
          const active = item.code === country.code;
          return (
            <Pressable
              key={item.code}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setCountry(item.code)}
              className={cx(
                'w-[48%] rounded-2xl border p-3',
                active ? 'border-primary bg-primary-soft' : 'border-line bg-white',
              )}
            >
              <View className="flex-row items-center justify-between">
                <View className="h-8 w-8 items-center justify-center rounded-full bg-canvas">
                  <Text className="text-[10px] font-extrabold text-ink">
                    {item.code}
                  </Text>
                </View>
                {active ? (
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={palette.primary}
                  />
                ) : null}
              </View>
              <Text className="mt-2 text-xs font-semibold text-ink" numberOfLines={1}>
                {item.name}
              </Text>
              <Text className="mt-0.5 text-[10px] text-muted">{item.currency}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text className="mt-6 text-[10px] font-bold uppercase tracking-widest text-muted">
        {t('localization.languageSection')}
      </Text>
      <View className="mt-3 flex-row flex-wrap gap-2">
        {languages.map((item) => {
          const active = item.code === language.code;
          return (
            <Pressable
              key={item.code}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setLanguage(item.code)}
              className={cx(
                'w-[48%] rounded-2xl border p-3',
                active ? 'border-primary bg-primary-soft' : 'border-line bg-white',
              )}
            >
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-bold text-ink">{item.nativeName}</Text>
                {active ? (
                  <Ionicons name="checkmark" size={16} color={palette.primary} />
                ) : null}
              </View>
              <Text className="mt-0.5 text-[10px] text-muted">{item.name}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text className="mt-6 text-[10px] font-bold uppercase tracking-widest text-muted">
        {t('localization.currencySection')}
      </Text>
      <View className="mt-3 flex-row flex-wrap gap-2">
        {currencies.map((item) => {
          const active = item.code === currency.code;
          return (
            <Pressable
              key={item.code}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setCurrency(item.code)}
              className={cx(
                'w-[31%] rounded-2xl border px-3 py-2.5',
                active ? 'border-primary bg-primary-soft' : 'border-line bg-white',
              )}
            >
              <Text
                className={cx(
                  'text-sm font-extrabold',
                  active ? 'text-primary-dark' : 'text-ink',
                )}
              >
                {item.code}
              </Text>
              <Text className="mt-0.5 text-[10px] text-muted">
                {item.symbol.trim()}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </BottomSheet>
  );
}
