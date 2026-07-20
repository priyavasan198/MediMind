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

import * as Notifications from 'expo-notifications';
import { supabase } from '../lib/supabase';

export default function AddMedicationScreen() {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');

  // 🔔 REAL TIME NOTIFICATION SCHEDULER
  const scheduleNotification = async (
    medicineName: string,
    timeStr: string
  ) => {
    try {
      const [hourMin, meridian] = timeStr.split(' ');

      let [hour, minute] = hourMin.split(':').map(Number);

      if (meridian === 'PM' && hour !== 12) hour += 12;
      if (meridian === 'AM' && hour === 12) hour = 0;

      const now = new Date();
      const target = new Date();

      target.setHours(hour);
      target.setMinutes(minute);
      target.setSeconds(0);

      // if time already passed → schedule next day
      if (target.getTime() <= now.getTime()) {
        target.setDate(target.getDate() + 1);
      }

      const seconds = Math.floor(
        (target.getTime() - now.getTime()) / 1000
      );

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '💊 MediMind Reminder',
          body: `Time to take ${medicineName}`,
        },
        trigger: {
  type: Notifications.SchedulableTriggerInputTypes.DAILY,
  hour,
  minute,
},
      });
    } catch (error: any) {
  console.log('Notification error:', error);

  Alert.alert(
    'Notification Error',
    String(error?.message || error)
  );
}
  };

  // 💾 SAVE MEDICATION
  const saveMedication = async () => {
    if (!name || !dosage || !time) {
      Alert.alert('Missing Information', 'Please fill all fields.');
      return;
    }

    const { error } = await supabase.from('medications').insert([
      {
        name,
        dosage,
        time,
        taken: false,
      },
    ]);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    // 🔔 schedule real notification
    await scheduleNotification(name, time);

    Alert.alert('Success', 'Medication saved & reminder set');

    router.back();
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Add Medication' }} />

      <View style={styles.container}>
        <Text style={styles.title}>💊 Add Medication</Text>

        <TextInput
          placeholder="Medication Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Dosage (e.g. 500mg)"
          style={styles.input}
          value={dosage}
          onChangeText={setDosage}
        />

        <TextInput
          placeholder="Time (e.g. 5:00 PM)"
          style={styles.input}
          value={time}
          onChangeText={setTime}
        />

        <TouchableOpacity style={styles.button} onPress={saveMedication}>
          <Text style={styles.buttonText}>Save Medication</Text>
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
    backgroundColor: 'white',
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
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});