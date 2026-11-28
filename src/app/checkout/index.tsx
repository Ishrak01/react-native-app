import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LocalizationSheet } from '@/components/localization/LocalizationSheet';
import { PaymentMethodCard } from '@/components/checkout/PaymentMethodCard';
import { ScreenHeader } from '@/components/layout/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { TextField } from '@/components/ui/TextField';
import { palette } from '@/constants/theme';
import { demoAddress } from '@/data/user';
import { useCart } from '@/hooks/useCart';
import { useLocalization } from '@/hooks/useLocalization';
import { useOrders } from '@/hooks/useOrders';
import { getPaymentMethodsForCountry, isWhatsAppCheckout } from '@/lib/payments';
import { getOrderTotals } from '@/lib/pricing';
import { processDemoPayment } from '@/services/paymentService';
import { buildOrderMessage, openWhatsApp } from '@/lib/whatsapp';
import type {
  CreateOrderInput,
  PaymentMethodId,
} from '@/types/order';

interface CheckoutForm {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

type FieldErrors = Partial<Record<keyof CheckoutForm, string>>;

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ method?: string }>();
  const { t, country, currency, rate, formatPrice } = useLocalization();
  const { items, subtotalBdt, hydrated, clearCart } = useCart();
  const { createOrder } = useOrders();

  const methods = useMemo(
    () => getPaymentMethodsForCountry(country.code),
    [country.code],
  );

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>(
    methods[0]?.id ?? 'whatsapp',
  );
  const [localizationOpen, setLocalizationOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState<CheckoutForm>({
    fullName: demoAddress.fullName,
    phone: demoAddress.phone,
    email: demoAddress.email ?? '',
    address: demoAddress.address,
    city: demoAddress.city,
    postalCode: demoAddress.postalCode ?? '',
    notes: '',
  });

  useEffect(() => {
    if (params.method && methods.some((method) => method.id === params.method)) {
      setPaymentMethod(params.method as PaymentMethodId);
    }
  }, [params.method, methods]);

  useEffect(() => {
    if (!methods.some((method) => method.id === paymentMethod)) {
      setPaymentMethod(methods[0]?.id ?? 'whatsapp');
    }
  }, [methods, paymentMethod]);

  const totals = getOrderTotals(subtotalBdt);

  const updateField = (key: keyof CheckoutForm, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) {
      setErrors((previous) => ({ ...previous, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: FieldErrors = {};

    if (form.fullName.trim().length < 2) {
      next.fullName = t('checkout.errorName');
    }
    if (form.phone.replace(/\D/g, '').length < 8) {
      next.phone = t('checkout.errorPhone');
    }
    if (form.address.trim().length < 5) {
      next.address = t('checkout.errorAddress');
    }
    if (form.city.trim().length < 2) {
      next.city = t('checkout.errorCity');
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (submitting || items.length === 0 || !validate()) {
      return;
    }

    setSubmitting(true);

    try {
      const paymentStatus = await processDemoPayment(paymentMethod);
      const input: CreateOrderInput = {
        items: items.map((item) => ({
          productId: item.product.id,
          title: item.product.title,
          image: item.product.images[0],
          unitPriceBdt: item.product.priceBdt,
          quantity: item.quantity,
        })),
        subtotalBdt: totals.subtotalBdt,
        shippingBdt: totals.shippingBdt,
        totalBdt: totals.totalBdt,
        currency: currency.code,
        exchangeRate: rate,
        paymentMethod,
        paymentStatus,
        status: paymentStatus === 'paid' ? 'confirmed' : 'pending',
        address: {
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          address: form.address.trim(),
          city: form.city.trim(),
          postalCode: form.postalCode.trim() || undefined,
          country: country.code,
          notes: form.notes.trim() || undefined,
        },
      };

      const order = await createOrder(input);

      if (isWhatsAppCheckout(paymentMethod)) {
        const message = buildOrderMessage({
          orderId: order.id,
          items: items.map((item) => ({
            title: item.product.title,
            quantity: item.quantity,
            lineTotal: formatPrice(item.product.priceBdt * item.quantity),
          })),
          subtotal: formatPrice(totals.subtotalBdt),
          shipping:
            totals.shippingBdt === 0
              ? t('common.free')
              : formatPrice(totals.shippingBdt),
          total: formatPrice(totals.totalBdt),
          customerName: form.fullName.trim(),
          phone: form.phone.trim(),
          address: `${form.address.trim()}, ${form.city.trim()}${
            form.postalCode.trim() ? ` ${form.postalCode.trim()}` : ''
          }, ${country.name}`,
          paymentMethod: t('payment.whatsapp'),
          note: form.notes,
        });

        const opened = await openWhatsApp(message);
        if (!opened) {
          Alert.alert(t('payment.whatsapp'), t('checkout.whatsappError'));
        }
      }

      clearCart();
      router.replace({
        pathname: '/order/[id]',
        params: { id: order.id, new: '1' },
      });
    } catch {
      Alert.alert(t('common.retry'), t('checkout.submitError'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: palette.canvas }}
    >
      <ScreenHeader
        title={t('checkout.title')}
        onBack={() => router.back()}
        right={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('localization.title')}
            onPress={() => setLocalizationOpen(true)}
            className="h-10 w-10 items-center justify-center rounded-full border border-line bg-white"
            style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
          >
            <Ionicons name="globe-outline" size={18} color={palette.ink} />
          </Pressable>
        }
      />

      {!hydrated ? null : items.length === 0 ? (
        <View className="px-5 pt-4">
          <EmptyState
            icon="bag-handle-outline"
            title={t('cart.empty')}
            description={t('checkout.emptyCart')}
            actionLabel={t('cart.startShopping')}
            onAction={() => router.replace('/shop')}
          />
        </View>
      ) : (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: insets.bottom + 32,
            }}
          >
            <View className="mt-1 rounded-3xl border border-line bg-white p-4">
              <View className="flex-row items-center gap-2">
                <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <Text className="text-[10px] font-extrabold text-white">1</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-extrabold text-ink">
                    {t('checkout.delivery')}
                  </Text>
                  <Text className="text-[10px] text-muted">
                    {t('checkout.deliveryHint')}
                  </Text>
                </View>
              </View>

              <View className="mt-4 gap-3">
                <TextField
                  label={t('checkout.fullName')}
                  value={form.fullName}
                  onChangeText={(value) => updateField('fullName', value)}
                  error={errors.fullName}
                  autoCapitalize="words"
                  leftIcon={
                    <Ionicons
                      name="person-outline"
                      size={15}
                      color={palette.muted}
                    />
                  }
                />
                <TextField
                  label={t('checkout.phone')}
                  value={form.phone}
                  onChangeText={(value) => updateField('phone', value)}
                  error={errors.phone}
                  keyboardType="phone-pad"
                  leftIcon={
                    <Ionicons
                      name="call-outline"
                      size={15}
                      color={palette.muted}
                    />
                  }
                />
                <TextField
                  label={t('checkout.email')}
                  value={form.email}
                  onChangeText={(value) => updateField('email', value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  leftIcon={
                    <Ionicons
                      name="mail-outline"
                      size={15}
                      color={palette.muted}
                    />
                  }
                />
                <TextField
                  label={t('checkout.address')}
                  value={form.address}
                  onChangeText={(value) => updateField('address', value)}
                  error={errors.address}
                  leftIcon={
                    <Ionicons
                      name="location-outline"
                      size={15}
                      color={palette.muted}
                    />
                  }
                />
                <View className="flex-row gap-3">
                  <TextField
                    label={t('checkout.city')}
                    value={form.city}
                    onChangeText={(value) => updateField('city', value)}
                    error={errors.city}
                    containerClassName="flex-1"
                  />
                  <TextField
                    label={t('checkout.postalCode')}
                    value={form.postalCode}
                    onChangeText={(value) => updateField('postalCode', value)}
                    keyboardType="numbers-and-punctuation"
                    containerClassName="flex-1"
                  />
                </View>
                <TextField
                  label={t('checkout.notes')}
                  value={form.notes}
                  onChangeText={(value) => updateField('notes', value)}
                  placeholder={t('checkout.notesPlaceholder')}
                  multiline
                />
              </View>
            </View>

            <View className="mt-4 rounded-3xl border border-line bg-white p-4">
              <View className="flex-row items-center gap-2">
                <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <Text className="text-[10px] font-extrabold text-white">2</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-extrabold text-ink">
                    {t('checkout.payment')}
                  </Text>
                  <Text className="text-[10px] text-muted">
                    {t('checkout.paymentHint')}
                  </Text>
                </View>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => setLocalizationOpen(true)}
                className="mt-3 flex-row items-center gap-3 rounded-2xl border border-line bg-canvas/60 p-3"
                style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
              >
                <View className="h-9 w-9 items-center justify-center rounded-full bg-white">
                  <Text className="text-[10px] font-extrabold text-ink">
                    {country.code}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-[9px] font-semibold uppercase tracking-wide text-muted">
                    {t('common.country')}
                  </Text>
                  <Text className="text-xs font-bold text-ink">
                    {country.name} · {currency.code}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={15}
                  color={palette.muted}
                />
              </Pressable>

              <View className="mt-3 gap-2">
                {methods.map((method) => (
                  <PaymentMethodCard
                    key={method.id}
                    method={method}
                    selected={paymentMethod === method.id}
                    onPress={() => setPaymentMethod(method.id)}
                  />
                ))}
              </View>

              {isWhatsAppCheckout(paymentMethod) ? (
                <View className="mt-3 flex-row items-start gap-2 rounded-2xl bg-[#E7F9EE] p-3">
                  <Ionicons
                    name="logo-whatsapp"
                    size={15}
                    color={palette.whatsapp}
                  />
                  <Text className="flex-1 text-[10px] leading-4 text-[#1E6B3B]">
                    {t('checkout.whatsappNote')}
                  </Text>
                </View>
              ) : null}
            </View>

            <View className="mt-4 rounded-3xl border border-line bg-white p-4">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-extrabold text-ink">
                  {t('checkout.summary')}
                </Text>
                <Text className="text-[10px] text-muted">
                  {t('checkout.items', {
                    count: items.reduce(
                      (total, item) => total + item.quantity,
                      0,
                    ),
                  })}
                </Text>
              </View>

              <View className="mt-3 gap-2">
                {items.slice(0, 3).map((item) => (
                  <View key={item.product.id} className="flex-row items-center gap-2.5">
                    <View className="h-10 w-10 overflow-hidden rounded-xl bg-canvas">
                      <Image
                        source={item.product.images[0]}
                        contentFit="cover"
                        style={{ width: '100%', height: '100%' }}
                      />
                    </View>
                    <Text
                      className="flex-1 text-[11px] font-medium text-ink"
                      numberOfLines={1}
                    >
                      {item.product.title}
                    </Text>
                    <Text className="text-[10px] text-muted">x{item.quantity}</Text>
                    <Text className="text-[11px] font-semibold text-ink">
                      {formatPrice(item.product.priceBdt * item.quantity)}
                    </Text>
                  </View>
                ))}
                {items.length > 3 ? (
                  <Text className="text-[10px] text-muted">
                    +{items.length - 3} more
                  </Text>
                ) : null}
              </View>

              <View className="mt-3 gap-2 border-t border-line pt-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-xs text-muted">{t('common.subtotal')}</Text>
                  <Text className="text-xs font-semibold text-ink">
                    {formatPrice(totals.subtotalBdt)}
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-xs text-muted">{t('common.shipping')}</Text>
                  <Text
                    className="text-xs font-semibold"
                    style={{
                      color:
                        totals.shippingBdt === 0 ? palette.primary : palette.ink,
                    }}
                  >
                    {totals.shippingBdt === 0
                      ? t('common.free')
                      : formatPrice(totals.shippingBdt)}
                  </Text>
                </View>
                <View className="mt-1 flex-row items-center justify-between border-t border-line pt-3">
                  <Text className="text-sm font-bold text-ink">
                    {t('common.total')}
                  </Text>
                  <Text className="text-xl font-extrabold tracking-tight text-ink">
                    {formatPrice(totals.totalBdt)}
                  </Text>
                </View>
                <Text className="text-right text-[9px] text-muted">
                  {t('checkout.shippingTo', { country: country.name })}
                </Text>
              </View>
            </View>

            <View className="mt-4 flex-row items-start gap-2 rounded-2xl bg-[#FFF4E0] p-3">
              <Ionicons
                name="information-circle-outline"
                size={15}
                color="#A9660B"
              />
              <Text className="flex-1 text-[10px] leading-4 text-[#7A4B08]">
                {t('checkout.demoNote')}
              </Text>
            </View>

            <Button
              label={
                isWhatsAppCheckout(paymentMethod)
                  ? t('checkout.sendWhatsApp')
                  : t('checkout.placeOrder')
              }
              className="mt-5"
              size="lg"
              loading={submitting}
              icon={
                isWhatsAppCheckout(paymentMethod) ? (
                  <Ionicons
                    name="logo-whatsapp"
                    size={18}
                    color={palette.white}
                  />
                ) : (
                  <Ionicons
                    name="lock-closed"
                    size={15}
                    color={palette.white}
                  />
                )
              }
              onPress={handleSubmit}
            />
            <View className="mt-3 flex-row items-center justify-center gap-1.5">
              <Ionicons
                name="shield-checkmark-outline"
                size={12}
                color={palette.muted}
              />
              <Text className="text-[10px] text-muted">
                {t('checkout.secure')}
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      )}

      <LocalizationSheet
        visible={localizationOpen}
        onClose={() => setLocalizationOpen(false)}
      />
    </SafeAreaView>
  );
}
