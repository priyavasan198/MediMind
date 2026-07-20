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

export default function AppointmentScreen() {
  const [appointments, setAppointments] = useState<any[]>([]);

  const [editingItem, setEditingItem] = useState<any>(null);
  const [doctorName, setDoctorName] = useState('');
  const [hospital, setHospital] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [notes, setNotes] = useState('');

  const fetchAppointments = async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      const cleanData = (data || []).filter(
        item => item && item.id
      );
      setAppointments(cleanData);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const deleteAppointment = async (id: string) => {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    fetchAppointments();
  };

  const openEdit = (item: any) => {
    setEditingItem(item);
    setDoctorName(item.doctor_name);
    setHospital(item.hospital);
    setAppointmentDate(item.appointment_date);
    setAppointmentTime(item.appointment_time);
    setNotes(item.notes || '');
  };

  const saveEdit = async () => {
    if (!editingItem) return;

    const { error } = await supabase
      .from('appointments')
      .update({
        doctor_name: doctorName,
        hospital,
        appointment_date: appointmentDate,
        appointment_time: appointmentTime,
        notes,
      })
      .eq('id', editingItem.id);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    setEditingItem(null);
    fetchAppointments();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Appointments</Text>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push('/add-appointment')}
      >
        <Text style={styles.addButtonText}>
          + Add Appointment
        </Text>
      </TouchableOpacity>

      <FlatList
        data={appointments}
        keyExtractor={(item, index) =>
          item?.id?.toString() || index.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              👨‍⚕️ Doctor Name: {item.doctor_name}
            </Text>

            <Text style={styles.cardTitle}>
              🏥 Hospital: {item.hospital}
            </Text>

            <Text style={styles.cardTitle}>
              📅 Date: {item.appointment_date}
            </Text>

            <Text style={styles.cardTitle}>
              ⏰ Time: {item.appointment_time}
            </Text>

            <Text style={styles.cardTitle}>
              📝 Notes: {item.notes || 'None'}
            </Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => openEdit(item)}
              >
                <Text style={styles.buttonText}>
                  Edit
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteAppointment(item.id)}
              >
                <Text style={styles.buttonText}>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={!!editingItem} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            Edit Appointment
          </Text>

          <TextInput
            style={styles.input}
            value={doctorName}
            onChangeText={setDoctorName}
            placeholder="Doctor Name"
          />

          <TextInput
            style={styles.input}
            value={hospital}
            onChangeText={setHospital}
            placeholder="Hospital"
          />

          <TextInput
            style={styles.input}
            value={appointmentDate}
            onChangeText={setAppointmentDate}
            placeholder="Date"
          />

          <TextInput
            style={styles.input}
            value={appointmentTime}
            onChangeText={setAppointmentTime}
            placeholder="Time"
          />

          <TextInput
            style={styles.input}
            value={notes}
            onChangeText={setNotes}
            placeholder="Notes"
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveEdit}
          >
            <Text style={styles.buttonText}>
              Save Changes
            </Text>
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
    backgroundColor: '#F5F7FA',
    padding: 20,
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
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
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
    color: '#fff',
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