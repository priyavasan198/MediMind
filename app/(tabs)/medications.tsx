import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { supabase } from '../../lib/supabase';

export default function MedicationsScreen() {
  const [data, setData] = useState<any[]>([]);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [editName, setEditName] = useState('');
  const [editDosage, setEditDosage] = useState('');
  const [editTime, setEditTime] = useState('');

  const fetchMedications = async () => {
    const { data, error } = await supabase
      .from('medications')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      const cleanData = (data || []).filter((item) => item && item.id);
      setData(cleanData);
    }
  };

  useEffect(() => {
    fetchMedications();
  }, []);

  const deleteMedication = async (id: string) => {
    const { error } = await supabase
      .from('medications')
      .delete()
      .eq('id', id);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    fetchMedications();
  };

  const openEdit = (item: any) => {
    setEditingItem(item);
    setEditName(item.name);
    setEditDosage(item.dosage);
    setEditTime(item.time);
  };

  const saveEdit = async () => {
    if (!editingItem) return;

    const { error } = await supabase
      .from('medications')
      .update({
        name: editName,
        dosage: editDosage,
        time: editTime,
      })
      .eq('id', editingItem.id);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    setEditingItem(null);
    fetchMedications();
  };

  // ⭐ TOGGLE TAKEN / UNDO TAKEN
  const toggleTaken = async (item: any) => {
    const { error } = await supabase
      .from('medications')
      .update({ taken: !item.taken })
      .eq('id', item.id);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    fetchMedications();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💊 Medications</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/add-medication')}
      >
        <Text style={styles.addButtonText}>+ Add Medication</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        keyExtractor={(item, index) =>
          item?.id?.toString() || index.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.medicationName}>
              💊 Name: {item?.name}
            </Text>

            <Text style={styles.medicationName}>
              💉 Dosage: {item?.dosage}
            </Text>

            <Text style={styles.medicationName}>
              ⏰ Time: {item?.time}
            </Text>

            {/* STATUS */}
            <Text
              style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: item?.taken ? 'green' : 'orange',
                marginTop: 5,
              }}
            >
              {item?.taken ? '✅ Status: Taken' : '⏳ Status: Pending'}
            </Text>

            <View style={styles.buttonRow}>
              {/* TOGGLE BUTTON */}
              <TouchableOpacity
                style={{
                  backgroundColor: item?.taken ? '#6B7280' : '#22C55E',
                  padding: 10,
                  borderRadius: 8,
                  marginRight: 10,
                }}
                onPress={() => toggleTaken(item)}
              >
                <Text style={{ color: 'white', fontWeight: 'bold' }}>
                  {item?.taken ? 'Undo Taken ↩' : 'Mark as Taken'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.editButton}
                onPress={() => openEdit(item)}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteMedication(item.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* EDIT MODAL */}
      <Modal visible={!!editingItem} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Edit Medication</Text>

          <TextInput
            style={styles.input}
            placeholder="Medication Name"
            value={editName}
            onChangeText={setEditName}
          />

          <TextInput
            style={styles.input}
            placeholder="Dosage"
            value={editDosage}
            onChangeText={setEditDosage}
          />

          <TextInput
            style={styles.input}
            placeholder="Time"
            value={editTime}
            onChangeText={setEditTime}
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveEdit}
          >
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setEditingItem(null)}
          >
            <Text>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  addButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },

  addButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  medicationName: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
  },

  editButton: {
    backgroundColor: '#F59E0B',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },

  deleteButton: {
    backgroundColor: '#EF4444',
    padding: 10,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },

  modalContainer: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  saveButton: {
    backgroundColor: '#10B981',
    padding: 14,
    borderRadius: 10,
  },

  cancelButton: {
    marginTop: 15,
    alignItems: 'center',
  },
});