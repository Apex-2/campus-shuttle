import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

type Props = {
  label: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  accessibilityHint?: string;
};

export default function AccessibilitySwitch({
  label,
  value,
  onValueChange,
  accessibilityHint,
}: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label} accessibilityRole="text">
        {label}
      </Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  label: { fontSize: 16, color: '#111827', paddingRight: 12, flex: 1 },
});

