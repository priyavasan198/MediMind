import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🏥 MediMind</Text>
      <Text style={styles.subtitle}>
        Manage your medications and appointments easily like a pro! Stay on top of your health with MediMind by:
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>💊 Today's Medications</Text>
        
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📅 Upcoming Appointment</Text>
        
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>❤️ Health Summary</Text>
        
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Medication</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Appointment</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});