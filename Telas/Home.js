import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';

export default function Home() {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={['#7F00FF', '#E100FF', '#FF6B6B']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>🎉 Gerenciador de Festas</Text>
        <Text style={styles.subtitle}>Organize seus eventos com energia e estilo!</Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.btn, styles.btnPrimary]}
          onPress={() => navigation.navigate('ListarClientes')}
        >
          <AntDesign name="team" size={24} color="#fff" style={styles.icon} />
          <Text style={styles.txtBtn}>Clientes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.btnSecondary]}
          onPress={() => navigation.navigate('TelaCadCliente')}
        >
          <AntDesign name="adduser" size={24} color="#fff" style={styles.icon} />
          <Text style={styles.txtBtn}>Cadastrar Cliente</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#FF0080',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    color: '#FFE8FF',
    fontSize: 14,
    marginTop: 10,
    fontStyle: 'italic',
  },
  buttons: {
    width: '80%',
    alignItems: 'center',
    gap: 20,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    width: '100%',
    elevation: 8,
  },
  btnPrimary: {
    backgroundColor: '#0099FF',
    shadowColor: '#00E6FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  btnSecondary: {
    backgroundColor: '#FF007F',
    shadowColor: '#FF6BDF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  icon: {
    marginRight: 10,
  },
  txtBtn: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
