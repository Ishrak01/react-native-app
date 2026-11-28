import { useState, type ReactNode } from 'react';
import {
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { cx } from '@/lib/cx';
import { palette } from '@/constants/theme';

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  containerClassName?: string;
}

export function TextField({
  label,
  error,
  hint,
  leftIcon,
  containerClassName,
  multiline,
  onFocus,
  onBlur,
  ...rest
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View className={cx('gap-1.5', containerClassName)}>
      {label ? (
        <Text className="text-xs font-semibold text-ink">{label}</Text>
      ) : null}
      <View
        className={cx(
          'flex-row gap-2 rounded-2xl border bg-white px-4',
          multiline ? 'items-start py-3' : 'items-center py-0.5',
          error ? 'border-danger' : focused ? 'border-primary' : 'border-line',
        )}
      >
        {leftIcon}
        <TextInput
          className={cx(
            'flex-1 text-[15px] text-ink',
            multiline ? 'min-h-[76px] py-1' : 'h-11',
          )}
          placeholderTextColor={palette.muted}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          {...rest}
        />
      </View>
      {error ? (
        <Text className="text-[11px] font-medium text-danger">{error}</Text>
      ) : hint ? (
        <Text className="text-[11px] text-muted">{hint}</Text>
      ) : null}
    </View>
  );
}
