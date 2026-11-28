import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  TAB_BAR_BOTTOM_GAP,
  TAB_BAR_HEIGHT,
} from '@/constants/config';
import { floatingShadow, palette } from '@/constants/theme';
import { useCart } from '@/hooks/useCart';
import { useLocalization } from '@/hooks/useLocalization';
import { cx } from '@/lib/cx';
import type { TranslationKey } from '@/i18n';
import type { IconName } from '@/types/icons';

interface TabMeta {
  labelKey: TranslationKey;
  icon: IconName;
  activeIcon: IconName;
}

const TAB_META: Record<string, TabMeta> = {
  index: { labelKey: 'tabs.home', icon: 'home-outline', activeIcon: 'home' },
  shop: { labelKey: 'tabs.shop', icon: 'grid-outline', activeIcon: 'grid' },
  cart: {
    labelKey: 'tabs.cart',
    icon: 'bag-handle-outline',
    activeIcon: 'bag-handle',
  },
  orders: {
    labelKey: 'tabs.orders',
    icon: 'receipt-outline',
    activeIcon: 'receipt',
  },
  profile: {
    labelKey: 'tabs.profile',
    icon: 'person-outline',
    activeIcon: 'person',
  },
};

export function FloatingTabBar({
  state,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { itemCount } = useCart();
  const { t } = useLocalization();

  return (
    <View
      pointerEvents="box-none"
      className="absolute left-0 right-0 px-4"
      style={{ bottom: insets.bottom + TAB_BAR_BOTTOM_GAP, height: TAB_BAR_HEIGHT }}
    >
      <View
        className="flex-1 flex-row items-center rounded-full border border-[#ECEEEA] bg-white p-1.5"
        style={floatingShadow}
      >
        {state.routes.map((route, index) => {
          const meta = TAB_META[route.name];
          if (!meta) {
            return null;
          }

          const focused = state.index === index;
          const showBadge = route.name === 'cart' && itemCount > 0;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityLabel={t(meta.labelKey)}
              accessibilityState={{ selected: focused }}
              onPress={onPress}
              className={cx(
                'h-full flex-1 items-center justify-center rounded-full',
                focused ? 'bg-primary' : 'bg-transparent',
              )}
              style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
            >
              <View className="relative">
                <Ionicons
                  name={focused ? meta.activeIcon : meta.icon}
                  size={19}
                  color={focused ? palette.white : palette.muted}
                />
                {showBadge ? (
                  <View
                    className={cx(
                      'absolute -right-3 -top-1.5 min-w-[16px] items-center justify-center rounded-full px-1 py-0.5',
                      focused ? 'bg-white' : 'bg-primary',
                    )}
                  >
                    <Text
                      className={cx(
                        'text-[8px] font-extrabold',
                        focused ? 'text-primary' : 'text-white',
                      )}
                    >
                      {itemCount > 9 ? '9+' : itemCount}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text
                className={cx(
                  'mt-0.5 text-[9px] font-semibold',
                  focused ? 'text-white' : 'text-muted',
                )}
                numberOfLines={1}
              >
                {t(meta.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
