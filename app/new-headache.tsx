import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
} from 'react-native';

import { Text, View } from '@/components/Themed';
import { HeadacheStorage } from '@/utils/storage';

interface FormData {
  intensity: number;
  duration: number;
  location: string;
  triggers: string;
  symptoms: string;
  medications: string;
  notes: string;
}

export default function NewHeadacheScreen() {
  const router = useRouter();
  const [data, setData] = useState<FormData>({
    intensity: 5,
    duration: 1,
    location: '',
    triggers: '',
    symptoms: '',
    medications: '',
    notes: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!data.location.trim()) {
      Alert.alert('Missing Information', 'Please enter the location of your headache.');
      return;
    }

    setIsSaving(true);
    try {
      // Convert comma-separated strings to arrays
      const triggers = data.triggers.split(',').map(s => s.trim()).filter(s => s);
      const symptoms = data.symptoms.split(',').map(s => s.trim()).filter(s => s);
      const medications = data.medications.split(',').map(s => s.trim()).filter(s => s);

      await HeadacheStorage.saveEntry({
        date: new Date(),
        intensity: data.intensity,
        duration: data.duration,
        location: data.location.trim(),
        triggers,
        symptoms,
        medications,
        notes: data.notes.trim(),
      });

      Alert.alert(
        'Headache Logged',
        'Your headache has been recorded successfully!',
        [{ text: 'OK', onPress: () => router.replace('/(tabs)') }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to save headache. Please try again.');
      console.error('Error saving headache:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (field: keyof FormData, value: string | number) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Log New Headache</Text>
        <Text style={styles.subtitle}>Record details about your current headache</Text>
      </View>

      {/* Basic Information Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <FontAwesome name="info-circle" size={20} color="#007AFF" />
          <Text style={styles.sectionTitle}>Basic Information</Text>
        </View>
        <View style={styles.sectionContent}>
          <View style={styles.row}>
            <View style={[styles.field, styles.halfField]}>
              <Text style={styles.label}>Intensity</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={data.intensity}
                  onValueChange={(value) => updateField('intensity', value)}
                  style={styles.picker}
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
                    <Picker.Item key={num} label={`${num}/10`} value={num} />
                  ))}
                </Picker>
              </View>
            </View>
            <View style={[styles.field, styles.halfField]}>
              <Text style={styles.label}>Duration</Text>
              <TextInput
                style={styles.input}
                value={data.duration.toString()}
                onChangeText={(text) => updateField('duration', parseFloat(text) || 0)}
                keyboardType="numeric"
                placeholder="2.5"
              />
            </View>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.input}
              value={data.location}
              onChangeText={(text) => updateField('location', text)}
              placeholder="e.g., Right temple, Frontal"
            />
          </View>
        </View>
      </View>

      {/* Triggers & Symptoms Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <FontAwesome name="exclamation-triangle" size={20} color="#FF9500" />
          <Text style={styles.sectionTitle}>Triggers & Symptoms</Text>
        </View>
        <View style={styles.sectionContent}>
          <View style={styles.field}>
            <Text style={styles.label}>What triggered it?</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={data.triggers}
              onChangeText={(text) => updateField('triggers', text)}
              placeholder="e.g., Stress, Lack of sleep, Weather (comma-separated)"
              multiline
              numberOfLines={2}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Symptoms experienced</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={data.symptoms}
              onChangeText={(text) => updateField('symptoms', text)}
              placeholder="e.g., Throbbing pain, Nausea, Sensitivity to light (comma-separated)"
              multiline
              numberOfLines={3}
            />
          </View>
        </View>
      </View>

      {/* Relief & Notes Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <FontAwesome name="medkit" size={20} color="#34C759" />
          <Text style={styles.sectionTitle}>Relief & Notes</Text>
        </View>
        <View style={styles.sectionContent}>
          <View style={styles.field}>
            <Text style={styles.label}>Medications taken</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={data.medications}
              onChangeText={(text) => updateField('medications', text)}
              placeholder="e.g., Ibuprofen 400mg, Caffeine (comma-separated)"
              multiline
              numberOfLines={2}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Additional notes</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              value={data.notes}
              onChangeText={(text) => updateField('notes', text)}
              placeholder="Any other details about this headache..."
              multiline
              numberOfLines={3}
            />
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Pressable
          style={[styles.saveButton, isSaving && styles.disabledButton]}
          onPress={handleSave}
          disabled={isSaving}
        >
          <FontAwesome name={isSaving ? "spinner" : "save"} size={20} color="white" />
          <Text style={styles.saveButtonText}>
            {isSaving ? 'Saving...' : 'Save Headache'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={() => router.back()}
          disabled={isSaving}
        >
          <Text style={[styles.cancelButtonText, isSaving && styles.disabledText]}>
            Cancel
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: '#fff',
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
    color: '#333',
  },
  sectionContent: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  field: {
    marginBottom: 16,
  },
  halfField: {
    flex: 0.48,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
    color: '#333',
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fafafa',
  },
  picker: {
    height: 50,
    color: '#333',
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f5f5f5',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
  },
  disabledText: {
    color: '#ccc',
  },
});