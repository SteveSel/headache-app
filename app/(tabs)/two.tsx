import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { HeadacheEntry } from '@/types/headache';
import { HeadacheStorage } from '@/utils/storage';

export default function HistoryScreen() {
  const [entries, setEntries] = useState<HeadacheEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      const data = await HeadacheStorage.getAllEntries();
      // Sort by date, most recent first
      data.sort((a, b) => b.date.getTime() - a.date.getTime());
      setEntries(data);
    } catch (error) {
      console.error('Error loading entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderItem = ({ item }: { item: HeadacheEntry }) => (
    <View style={styles.headacheItem}>
      <View style={styles.itemHeader}>
        <Text style={styles.dateText}>{formatDate(item.date)}</Text>
        <View style={styles.intensityContainer}>
          <Text style={styles.intensityText}>{item.intensity}/10</Text>
        </View>
      </View>
      <Text style={styles.detailsText}>
        Duration: {item.duration} hour{item.duration !== 1 ? 's' : ''} • Location: {item.location}
      </Text>
      {item.triggers.length > 0 && (
        <Text style={styles.secondaryText}>
          Triggers: {item.triggers.join(', ')}
        </Text>
      )}
      {item.symptoms.length > 0 && (
        <Text style={styles.secondaryText}>
          Symptoms: {item.symptoms.join(', ')}
        </Text>
      )}
      {item.medications.length > 0 && (
        <Text style={styles.secondaryText}>
          Medications: {item.medications.join(', ')}
        </Text>
      )}
      {item.notes && (
        <Text style={styles.notesText}>{item.notes}</Text>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Headache History</Text>
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Headache History</Text>

        {entries.length === 0 ? (
          <View style={styles.emptyContainer}>
            <FontAwesome name="history" size={64} color="#ccc" />
            <Text style={styles.emptyTitle}>No headaches logged yet</Text>
            <Text style={styles.emptySubtitle}>
              Start tracking your headaches to see your history here
            </Text>
            <Link href="/new-headache" asChild>
              <Pressable style={styles.emptyButton}>
                <Text style={styles.emptyButtonText}>Log Your First Headache</Text>
              </Pressable>
            </Link>
          </View>
        ) : (
          <FlatList
            data={entries}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
          />
        )}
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
    color: '#333',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  emptyButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 28,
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
  emptyButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: 20,
  },
  headacheItem: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  intensityContainer: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  intensityText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  detailsText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
  },
  secondaryText: {
    fontSize: 14,
    color: '#777',
    marginBottom: 4,
  },
  notesText: {
    fontSize: 14,
    color: '#555',
    fontStyle: 'italic',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
});
