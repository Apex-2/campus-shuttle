import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ShuttleStop } from '../types/ShuttleStop';

type Props = {
  stop: ShuttleStop;
  isFavorite: boolean;
  onToggleFavorite: (stopId: string) => void;
};

function formatDistance(distanceMeters: number) {
  if (distanceMeters < 1000) return `${Math.round(distanceMeters)} m`;
  const km = distanceMeters / 1000;
  return `${km.toFixed(1)} km`;
}

export default function ShuttleStopCard({ stop, isFavorite, onToggleFavorite }: Props) {
  const accessibilitySummary = [
    `Wheelchair access: ${stop.accessibility.wheelchairAccessible ? 'Yes' : 'No'}`,
    `Step-free access: ${stop.accessibility.stepFreeAccess ? 'Yes' : 'No'}`,
  ].join('. ');

  return (
    <View
      style={styles.card}
      accessible
      accessibilityLabel={`${stop.name}. Next shuttle in ${stop.nextArrivalMinutes} minutes. ${accessibilitySummary}`}
    >
      <View style={styles.topRow}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={styles.title}>{stop.name}</Text>
          <Text style={styles.meta}>Building: {stop.building}</Text>
        </View>

        <Pressable
          onPress={() => onToggleFavorite(stop.id)}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? `Unsave ${stop.name}` : `Save ${stop.name}`}
          accessibilityHint="Stores this stop in your favorites list for this session"
          style={({ pressed }) => [styles.saveButton, pressed ? { opacity: 0.8 } : null]}
        >
          <Text style={styles.saveButtonText}>{isFavorite ? 'Saved' : 'Save stop'}</Text>
        </Pressable>
      </View>

      <Text style={styles.meta}>Distance: {formatDistance(stop.distanceMeters)}</Text>
      <Text style={styles.meta}>Next arrival: {stop.nextArrivalMinutes} min</Text>
      <Text style={styles.meta}>Routes: {stop.routeIds.join(', ')}</Text>

      <View style={styles.accessibilityBlock}>
        <Text style={styles.blockTitle}>Mobility access</Text>
        <Text style={styles.accessibilityLine}>
          Wheelchair: {stop.accessibility.wheelchairAccessible ? 'Yes' : 'No'}
        </Text>
        <Text style={styles.accessibilityLine}>
          Step-free approach: {stop.accessibility.stepFreeAccess ? 'Yes' : 'No'}
        </Text>
        <Text style={styles.accessibilityLine}>
          Ramp: {stop.accessibility.rampAvailable ? 'Yes' : 'No'}
        </Text>
        <Text style={styles.accessibilityLine}>
          Elevator: {stop.accessibility.elevatorAvailable ? 'Yes' : 'No'}
        </Text>
      </View>

      <View style={styles.notesBlock}>
        <Text style={styles.blockTitle}>Accessible route notes</Text>
        <Text style={styles.notesText}>{stop.notes}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  topRow: { flexDirection: 'row', alignItems: 'flex-start' },
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },
  meta: { marginTop: 4, fontSize: 14, color: '#374151' },
  saveButton: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#111827',
  },
  saveButtonText: { color: '#ffffff', fontWeight: '700', fontSize: 13 },
  accessibilityBlock: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  blockTitle: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 6 },
  accessibilityLine: { fontSize: 13.5, color: '#374151', marginBottom: 2 },
  notesBlock: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  notesText: { fontSize: 13.5, color: '#374151', lineHeight: 18 },
});

