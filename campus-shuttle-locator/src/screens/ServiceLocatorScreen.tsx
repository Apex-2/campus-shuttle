import React, { useMemo, useState } from 'react';
import { FlatList, Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';

import { MOCK_SHUTTLE_STOPS } from '../data/mockShuttleStops';
import { ShuttleStop } from '../types/ShuttleStop';
import AccessibilityChip from '../components/AccessibilityChip';
import StopFiltersPanel from '../components/StopFiltersPanel';
import StopSearchBar from '../components/StopSearchBar';
import ShuttleStopCard from '../components/ShuttleStopCard';

type SortMode = 'closest' | 'nextArrival';

export default function ServiceLocatorScreen() {
  const [query, setQuery] = useState('');
  const [wheelchairOnly, setWheelchairOnly] = useState(false);
  const [stepFreeOnly, setStepFreeOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('closest');
  const [favoriteStopIds, setFavoriteStopIds] = useState<Set<string>>(() => new Set());

  const activeFiltersLabel = useMemo(() => {
    const active: string[] = [];
    if (wheelchairOnly) active.push('Wheelchair accessible only');
    if (stepFreeOnly) active.push('Step-free only');
    if (active.length === 0) return 'No mobility filters applied';
    return active.join(' + ');
  }, [stepFreeOnly, wheelchairOnly]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    let filtered: ShuttleStop[] = MOCK_SHUTTLE_STOPS.slice();

    if (q.length > 0) {
      filtered = filtered.filter((stop) => {
        const haystack = `${stop.name} ${stop.building}`.toLowerCase();
        return haystack.includes(q);
      });
    }

    if (wheelchairOnly) {
      filtered = filtered.filter((stop) => stop.accessibility.wheelchairAccessible);
    }

    if (stepFreeOnly) {
      filtered = filtered.filter((stop) => stop.accessibility.stepFreeAccess);
    }

    filtered.sort((a, b) => {
      if (sortMode === 'closest') return a.distanceMeters - b.distanceMeters;
      return a.nextArrivalMinutes - b.nextArrivalMinutes;
    });

    return filtered;
  }, [query, stepFreeOnly, sortMode, wheelchairOnly]);

  function toggleFavorite(stopId: string) {
    setFavoriteStopIds((prev) => {
      const next = new Set(prev);
      if (next.has(stopId)) next.delete(stopId);
      else next.add(stopId);
      return next;
    });
  }

  return (
    <Pressable
      style={styles.container}
      onPress={() => Keyboard.dismiss()}
      accessibilityLabel="Service locator screen"
    >
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="never"
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Campus Shuttle Service Locator</Text>
            <Text style={styles.subtitle} accessibilityRole="text">
              Built for students with mobility challenges. Filter by wheelchair access and step-free approach.
            </Text>

            <StopSearchBar value={query} onChangeText={setQuery} />

            <View style={styles.filterChipsRow}>
              <AccessibilityChip label={activeFiltersLabel} />
              {favoriteStopIds.size > 0 ? (
                <AccessibilityChip label={`${favoriteStopIds.size} favorite${favoriteStopIds.size === 1 ? '' : 's'}`} />
              ) : null}
            </View>

            <StopFiltersPanel
              wheelchairOnly={wheelchairOnly}
              stepFreeOnly={stepFreeOnly}
              onChange={({ wheelchairOnly: nextWheelchairOnly, stepFreeOnly: nextStepFreeOnly }) => {
                setWheelchairOnly(nextWheelchairOnly);
                setStepFreeOnly(nextStepFreeOnly);
              }}
              sortMode={sortMode}
              onChangeSortMode={setSortMode}
            />

            <Text
              style={styles.resultsCount}
              accessibilityLiveRegion="polite"
              accessibilityRole="summary"
            >
              {results.length} stop{results.length === 1 ? '' : 's'} found
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <ShuttleStopCard stop={item} isFavorite={favoriteStopIds.has(item.id)} onToggleFavorite={toggleFavorite} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No matching stops</Text>
            <Text style={styles.emptyText}>
              Try clearing search terms or turning off one of the mobility filters.
            </Text>

            <Pressable
              onPress={() => {
                setQuery('');
                setWheelchairOnly(false);
                setStepFreeOnly(false);
                setSortMode('closest');
              }}
              style={styles.resetButton}
              accessibilityRole="button"
              accessibilityLabel="Reset filters"
            >
              <Text style={styles.resetButtonText}>Reset filters</Text>
            </Pressable>
          </View>
        }
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: { paddingBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#111827', paddingHorizontal: 16, marginTop: 10 },
  subtitle: {
    paddingHorizontal: 16,
    paddingTop: 8,
    fontSize: 14.5,
    color: '#374151',
    lineHeight: 20,
  },
  filterChipsRow: {
    paddingHorizontal: 16,
    paddingTop: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  resultsCount: {
    marginTop: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  emptyState: { padding: 16, alignItems: 'flex-start' },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#111827' },
  emptyText: { marginTop: 6, fontSize: 14.5, color: '#374151', lineHeight: 20 },
  resetButton: {
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#111827',
  },
  resetButtonText: { color: '#ffffff', fontWeight: '800' },
});

