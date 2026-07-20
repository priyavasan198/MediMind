import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { supabase } from '../../lib/supabase';

export default function ProfileScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
const [profile, setProfile] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const {
          data: { user: currentUser },
        } = await supabase.auth.getUser();
        if (mounted) setUser(currentUser ?? null);
        if (currentUser) {
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', currentUser.id)
    .single();

  setProfile(data);
  console.log('Profile Data:', data);
}

      } catch (err) {
        // ignore
      }
    })();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      data.subscription?.unsubscribe();
    };
  }, []);

  const signIn = async () => {
  setLoading(true);

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    setLoading(false);
    Alert.alert('Sign in error', error.message);
    return;
  }

  setUser(data.user ?? null);

  const { data: profileData } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', data.user.id)
    .single();

  setProfile(profileData);

  setLoading(false);
};

  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    setLoading(false);
    if (error) {
      Alert.alert('Sign out error', error.message);
      return;
    }
    setUser(null);
  };

  return (
    <ScrollView style={styles.container}>
      {user ? (
        <>
          <View style={styles.profileCard}>
            <Text style={styles.avatar}>👤</Text>
            <Text style={styles.name}>
  {profile?.full_name ?? user.email}
</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>

          <View style={styles.card}>
  <Text style={styles.cardTitle}>❤️ Health Summary</Text>
  <Text>Blood Group: {profile?.blood_group ?? 'Not set'}</Text>
  <Text>Allergies: {profile?.allergies ?? 'Not set'}</Text>
  <Text>Age: {profile?.age ?? 'Not set'}</Text>
  <Text>Gender: {profile?.gender ?? 'Not set'}</Text>
  <Text>
    Emergency Contact: {profile?.emergency_contact ?? 'Not set'}
  </Text>
</View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>⚙️ Settings</Text>
            <Text>Notification Settings</Text>
            <Text>Reminder Preferences</Text>
            <Text>Account Settings</Text>
          </View>

          <TouchableOpacity style={styles.logoutButton} onPress={signOut} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.logoutText}>Logout</Text>
            )}
          </TouchableOpacity>
        </>
      ) : (
        <View>
          <Text style={styles.loginTitle}>Sign in to your account</Text>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={signIn} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Sign In</Text>}
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    fontSize: 60,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
  },
  email: {
    color: 'gray',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  logoutText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    marginTop: 6,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});