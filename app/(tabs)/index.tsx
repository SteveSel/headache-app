import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { HeadacheStorage } from '@/utils/storage';

export default function DashboardScreen() {
  const [stats, setStats] = useState({
    totalHeadaches: 0,
    thisWeekCount: 0,
    averageIntensity: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await HeadacheStorage.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Headache Tracker</Text>
      <Text style={styles.subtitle}>Track and manage your headaches</Text>

      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>This Week</Text>
        <Text style={styles.statsValue}>
          {loading ? '...' : stats.thisWeekCount} headache{stats.thisWeekCount !== 1 ? 's' : ''}
        </Text>
        <Text style={styles.statsSubtitle}>
          {loading ? 'Loading...' : stats.totalHeadaches === 0 ? 'No data yet' : `${stats.totalHeadaches} total recorded`}
        </Text>
        {stats.averageIntensity > 0 && (
          <Text style={styles.averageText}>
            Avg intensity: {stats.averageIntensity}/10
          </Text>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <Link href="/new-headache" asChild>
          <Pressable style={styles.addButton}>
            <FontAwesome name="plus" size={20} color="white" />
            <Text style={styles.addButtonText}>Log New Headache</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  statsContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  statsValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  averageText: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 8,
    fontWeight: '500',
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 40,
  },
  addButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
});
