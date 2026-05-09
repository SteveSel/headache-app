import AsyncStorage from '@react-native-async-storage/async-storage';
import { HeadacheEntry } from '../types/headache';

const STORAGE_KEY = '@headache_entries';

export class HeadacheStorage {
  static async getAllEntries(): Promise<HeadacheEntry[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        // Convert date strings back to Date objects
        return parsed.map((entry: any) => ({
          ...entry,
          date: new Date(entry.date),
          reliefStartTime: entry.reliefStartTime ? new Date(entry.reliefStartTime) : undefined,
          reliefEndTime: entry.reliefEndTime ? new Date(entry.reliefEndTime) : undefined,
        }));
      }
      return [];
    } catch (error) {
      console.error('Error loading headache entries:', error);
      return [];
    }
  }

  static async saveEntry(entry: Omit<HeadacheEntry, 'id'>): Promise<HeadacheEntry> {
    try {
      const entries = await this.getAllEntries();
      const newEntry: HeadacheEntry = {
        ...entry,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      };

      entries.push(newEntry);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      return newEntry;
    } catch (error) {
      console.error('Error saving headache entry:', error);
      throw error;
    }
  }

  static async updateEntry(id: string, updates: Partial<HeadacheEntry>): Promise<void> {
    try {
      const entries = await this.getAllEntries();
      const index = entries.findIndex(entry => entry.id === id);

      if (index !== -1) {
        entries[index] = { ...entries[index], ...updates };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      }
    } catch (error) {
      console.error('Error updating headache entry:', error);
      throw error;
    }
  }

  static async deleteEntry(id: string): Promise<void> {
    try {
      const entries = await this.getAllEntries();
      const filteredEntries = entries.filter(entry => entry.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredEntries));
    } catch (error) {
      console.error('Error deleting headache entry:', error);
      throw error;
    }
  }

  static async getEntriesThisWeek(): Promise<HeadacheEntry[]> {
    const entries = await this.getAllEntries();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    return entries.filter(entry => entry.date >= oneWeekAgo);
  }

  static async getStats(): Promise<{
    totalHeadaches: number;
    averageIntensity: number;
    averageDuration: number;
    thisWeekCount: number;
  }> {
    const entries = await this.getAllEntries();
    const thisWeekEntries = await this.getEntriesThisWeek();

    if (entries.length === 0) {
      return {
        totalHeadaches: 0,
        averageIntensity: 0,
        averageDuration: 0,
        thisWeekCount: 0,
      };
    }

    const averageIntensity = entries.reduce((sum, entry) => sum + entry.intensity, 0) / entries.length;
    const averageDuration = entries.reduce((sum, entry) => sum + entry.duration, 0) / entries.length;

    return {
      totalHeadaches: entries.length,
      averageIntensity: Math.round(averageIntensity * 10) / 10,
      averageDuration: Math.round(averageDuration * 10) / 10,
      thisWeekCount: thisWeekEntries.length,
    };
  }
}