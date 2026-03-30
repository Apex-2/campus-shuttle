import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  label: string;
};

export default function AccessibilityChip({ label }: Props) {
  return (
    <View style={styles.chip} accessible accessibilityRole="text" accessibilityLabel={label}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#111827',
    marginRight: 8,
    marginBottom: 8,
  },
  text: { color: '#ffffff', fontWeight: '800', fontSize: 13.5 },
});

