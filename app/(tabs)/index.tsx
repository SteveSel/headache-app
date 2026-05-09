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
      <View style={styles.content}>
        <Text style={styles.title}>Headache Tracker</Text>
        <Text style={styles.subtitle}>Track and manage your headaches</Text>

        <View style={styles.statsCard}>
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

        <Link href="/new-headache" asChild>
          <Pressable style={styles.addButton}>
            <FontAwesome name="plus" size={24} color="white" />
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
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },
  statsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  statsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  statsSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  averageText: {
    fontSize: 16,
    color: '#007AFF',
    marginTop: 12,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  addButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 12,
  },
});
