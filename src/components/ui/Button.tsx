import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  type PressableProps,
} from 'react-native';
import { cx } from '@/lib/cx';
import { palette } from '@/constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'whatsapp' | 'ghost' | 'dark';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  textClassName?: string;
}

const variantStyles: Record<ButtonVariant, { container: string; text: string }> = {
  primary: { container: 'bg-primary', text: 'text-white' },
  secondary: { container: 'bg-primary-soft', text: 'text-primary-dark' },
  outline: { container: 'border border-line bg-white', text: 'text-ink' },
  whatsapp: { container: 'bg-whatsapp', text: 'text-white' },
  ghost: { container: 'bg-transparent', text: 'text-ink' },
  dark: { container: 'bg-ink', text: 'text-white' },
};

const sizeStyles: Record<ButtonSize, { container: string; text: string }> = {
  sm: { container: 'h-10 px-4', text: 'text-xs' },
  md: { container: 'h-12 px-5', text: 'text-sm' },
  lg: { container: 'h-14 px-6', text: 'text-base' },
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  icon,
  loading = false,
  fullWidth = true,
  disabled,
  className,
  textClassName,
  ...rest
}: ButtonProps) {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];
  const isDisabled = disabled || loading;
  const spinnerColor =
    variant === 'primary' || variant === 'dark' || variant === 'whatsapp'
      ? palette.white
      : palette.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={isDisabled}
      className={cx(
        'flex-row items-center justify-center gap-2 rounded-full',
        variantStyle.container,
        sizeStyle.container,
        fullWidth && 'w-full',
        isDisabled && 'opacity-50',
        className,
      )}
      style={({ pressed }) => (pressed && !isDisabled ? { opacity: 0.86 } : undefined)}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        icon
      )}
      <Text className={cx('font-semibold', variantStyle.text, sizeStyle.text, textClassName)}>
        {label}
      </Text>
    </Pressable>
  );
}
