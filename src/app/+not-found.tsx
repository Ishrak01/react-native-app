import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { palette } from '@/constants/theme';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-5xl font-extrabold text-primary">404</Text>
        <Text className="mt-3 text-lg font-extrabold text-ink">Page not found</Text>
        <Text className="mt-1 text-center text-xs leading-5 text-muted">
          The screen you are looking for does not exist.
        </Text>
        <Button
          label="Back to home"
          className="mt-6 px-8"
          fullWidth={false}
          onPress={() => router.replace('/')}
        />
      </View>
    </SafeAreaView>
  );
}
