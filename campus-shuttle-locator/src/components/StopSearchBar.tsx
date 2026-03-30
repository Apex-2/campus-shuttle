import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

type Props = {
  value: string;
  onChangeText: (next: string) => void;
};

export default function StopSearchBar({ value, onChangeText }: Props) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Search building or stop name"
        placeholderTextColor="#6b7280"
        autoCorrect={false}
        autoCapitalize="words"
        accessibilityLabel="Search shuttle stops"
        accessibilityHint="Type a building name or stop name to filter results"
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 8 },
  input: {
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#111827',
  },
});

