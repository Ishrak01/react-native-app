import type { ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function BottomSheet({
  visible,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View className="flex-1 justify-end">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          className="absolute inset-0 bg-black/40"
        />
        <View
          className="rounded-t-[32px] bg-white"
          style={{ maxHeight: '88%', paddingBottom: insets.bottom + 16 }}
        >
          <View className="items-center pb-2 pt-3">
            <View className="h-1.5 w-12 rounded-full bg-line" />
          </View>
          {title ? (
            <View className="px-5 pb-2 pt-1">
              <Text className="text-xl font-extrabold tracking-tight text-ink">{title}</Text>
              {subtitle ? (
                <Text className="mt-1 text-xs leading-5 text-muted">{subtitle}</Text>
              ) : null}
            </View>
          ) : null}
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ flexShrink: 1 }}
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8 }}
          >
            {children}
          </ScrollView>
          {footer ? <View className="px-5 pt-3">{footer}</View> : null}
        </View>
      </View>
    </Modal>
  );
}
