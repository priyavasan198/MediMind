import { Stack, router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { supabase } from '../lib/supabase';

export default function AddAppointmentScreen() {
  const [doctorName, setDoctorName] = useState('');
  const [hospital, setHospital] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [notes, setNotes] = useState('');

  const saveAppointment = async () => {
    if (
      !doctorName ||
      !hospital ||
      !appointmentDate ||
      !appointmentTime
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill all required fields.'
      );
      return;
    }

    const { error } = await supabase
      .from('appointments')
      .insert([
        {
          doctor_name: doctorName,
          hospital,
          appointment_date: appointmentDate,
          appointment_time: appointmentTime,
          notes,
        },
      ]);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    Alert.alert('Success', 'Appointment Added');
    router.back();
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Add Appointment' }} />

      <View style={styles.container}>
        <Text style={styles.title}>📅 Add Appointment</Text>

        <TextInput
          placeholder="Doctor Name"
          style={styles.input}
          value={doctorName}
          onChangeText={setDoctorName}
        />

        <TextInput
          placeholder="Hospital / Clinic"
          style={styles.input}
          value={hospital}
          onChangeText={setHospital}
        />

        <TextInput
          placeholder="Date"
          style={styles.input}
          value={appointmentDate}
          onChangeText={setAppointmentDate}
        />

        <TextInput
          placeholder="Time"
          style={styles.input}
          value={appointmentTime}
          onChangeText={setAppointmentTime}
        />

        <TextInput
          placeholder="Notes"
          style={styles.input}
          value={notes}
          onChangeText={setNotes}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={saveAppointment}
        >
          <Text style={styles.buttonText}>
            Save Appointment
          </Text>
        </TouchableOpacity>
      </View>
    </>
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
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});