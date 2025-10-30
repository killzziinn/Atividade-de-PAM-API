import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';
import api from '../components/Api';

export default function ListarClientes() {
  const navigation = useNavigation();
  const [clientes, setClientes] = useState([]);

  async function buscaClientes() {
    try {
      const response = await api.get('/clientes');
      setClientes(response.data);
    } catch (error) {
      Alert.alert('Erro ao buscar clientes', error.message || 'Erro desconhecido');
    }
  }

  async function excluir(id) {
    try {
      await api.delete(`/clientes/${id}`);
      buscaClientes();
    } catch (error) {
      Alert.alert('Erro ao excluir cliente', error.message || 'Erro desconhecido');
    }
  }

  useEffect(() => {
    buscaClientes();
  }, []);

  return (
    <LinearGradient
      colors={['#7F00FF', '#E100FF', '#FF6B6B']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('TelaCadCliente')}
      >
        <AntDesign name="adduser" size={20} color="#fff" style={styles.icon} />
        <Text style={styles.txtBtn}>Cadastrar Novo Cliente</Text>
      </TouchableOpacity>

      <FlatList
        data={clientes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardText}>👤 <Text style={styles.bold}>Nome:</Text> {item.nome}</Text>
            <Text style={styles.cardText}>🪪 <Text style={styles.bold}>CPF:</Text> {item.cpf}</Text>
            <Text style={styles.cardText}>💰 <Text style={styles.bold}>Saldo:</Text> R$ {item.saldo}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[styles.actionBtn, styles.editBtn]}
                onPress={() => navigation.navigate('TelaEditCliente', { cliente: item })}
              >
                <AntDesign name="edit" size={18} color="#fff" />
                <Text style={styles.txtAction}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionBtn, styles.deleteBtn]}
                onPress={() => excluir(item.id)}
              >
                <AntDesign name="deleteuser" size={18} color="#fff" />
                <Text style={styles.txtAction}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 40,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0099FF',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#00E6FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 6,
  },
  icon: {
    marginRight: 8,
  },
  txtBtn: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1.5,
    borderColor: '#fff',
    shadowColor: '#FF00CC',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 4,
  },
  cardText: {
    color: '#fff',
    fontSize: 16,
    marginVertical: 2,
  },
  bold: {
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    gap: 6,
  },
  editBtn: {
    backgroundColor: '#FF007F',
    shadowColor: '#FF6BDF',
    elevation: 5,
  },
  deleteBtn: {
    backgroundColor: '#FF3B3B',
    shadowColor: '#FF8F8F',
    elevation: 5,
  },
  txtAction: {
    color: '#fff',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
