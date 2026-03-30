import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import AccessibilitySwitch from './AccessibilitySwitch';

type Props = {
  wheelchairOnly: boolean;
  stepFreeOnly: boolean;
  onChange: (next: { wheelchairOnly: boolean; stepFreeOnly: boolean }) => void;
  sortMode: 'closest' | 'nextArrival';
  onChangeSortMode: (next: 'closest' | 'nextArrival') => void;
};

export default function StopFiltersPanel({
  wheelchairOnly,
  stepFreeOnly,
  onChange,
  sortMode,
  onChangeSortMode,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mobility filters</Text>

      <AccessibilitySwitch
        label="Wheelchair accessible only"
        value={wheelchairOnly}
        onValueChange={(next) => onChange({ wheelchairOnly: next, stepFreeOnly })}
        accessibilityHint="Show only stops with wheelchair access metadata"
      />
      <AccessibilitySwitch
        label="Step-free approach only"
        value={stepFreeOnly}
        onValueChange={(next) => onChange({ wheelchairOnly, stepFreeOnly: next })}
        accessibilityHint="Show only stops with a step-free route to the stop"
      />

      <Text style={[styles.heading, { marginTop: 10 }]}>Sort results</Text>
      <View style={styles.sortRow}>
        <Pressable
          onPress={() => onChangeSortMode('closest')}
          accessibilityRole="button"
          accessibilityLabel="Sort by closest"
          style={({ pressed }) => [
            styles.sortButton,
            sortMode === 'closest' ? styles.sortButtonActive : null,
            { marginRight: 10 },
            pressed ? { opacity: 0.85 } : null,
          ]}
        >
          <Text style={[styles.sortButtonText, sortMode === 'closest' ? styles.sortButtonTextActive : null]}>
            Closest
          </Text>
        </Pressable>

        <Pressable
          onPress={() => onChangeSortMode('nextArrival')}
          accessibilityRole="button"
          accessibilityLabel="Sort by next arrival time"
          style={({ pressed }) => [
            styles.sortButton,
            sortMode === 'nextArrival' ? styles.sortButtonActive : null,
            pressed ? { opacity: 0.85 } : null,
          ]}
        >
          <Text
            style={[styles.sortButtonText, sortMode === 'nextArrival' ? styles.sortButtonTextActive : null]}
          >
            Next arrival
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  heading: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 4 },
  sortRow: { flexDirection: 'row', marginTop: 10 },
  sortButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
  },
  sortButtonActive: { backgroundColor: '#111827', borderColor: '#111827' },
  sortButtonText: { fontSize: 14, color: '#111827', fontWeight: '700' },
  sortButtonTextActive: { color: '#ffffff' },
});

