import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AntDesign } from '@expo/vector-icons';
import api from '../components/Api';

export default function TelaEditCliente() {
  const navigation = useNavigation();
  const route = useRoute();
  const { cliente } = route.params || {};

  const [id, setId] = useState(String(cliente?.id ?? ''));
  const [nome, setNome] = useState(String(cliente?.nome ?? ''));
  const [cpf, setCpf] = useState(String(cliente?.cpf ?? ''));
  const [saldo, setSaldo] = useState(String(cliente?.saldo ?? ''));

  async function salvarAlteracoes() {
    try {
      const resp = await api.put('clientes', {
        id,
        nome,
        cpf,
        saldo,
      });
      Alert.alert('✅ Alterações salvas com sucesso!');
      navigation.navigate('ListarClientes');
    } catch (error) {
      Alert.alert('❌ Erro ao salvar alterações', error.message || 'Erro desconhecido');
    }
  }

  return (
    <LinearGradient
      colors={['#7F00FF', '#E100FF', '#FF6B6B']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, width: '100%' }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.titulo}>Editar Cliente</Text>

          <View style={styles.bloco}>
            <TextInput
              placeholder="Digite o nome do cliente..."
              placeholderTextColor="#EADCF8"
              value={nome}
              onChangeText={setNome}
              style={styles.input}
            />
            <TextInput
              placeholder="Digite o CPF do cliente..."
              placeholderTextColor="#EADCF8"
              value={cpf}
              onChangeText={setCpf}
              style={styles.input}
              keyboardType="numeric"
            />
            <TextInput
              placeholder="Digite o saldo do cliente..."
              placeholderTextColor="#EADCF8"
              value={saldo}
              onChangeText={setSaldo}
              style={styles.input}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity style={styles.btnSalvar} onPress={salvarAlteracoes}>
            <AntDesign name="save" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.txtBtn}>Salvar Alterações</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.btnSalvar, styles.btnVoltar]} onPress={() => navigation.goBack()}>
            <AntDesign name="arrowleft" size={22} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.txtBtn}>Voltar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#FF00CC',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
    marginBottom: 30,
  },
  bloco: {
    width: '85%',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
    borderWidth: 1.5,
    borderColor: '#fff',
    color: '#fff',
    fontSize: 16,
    shadowColor: '#FF00CC',
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 4,
  },
  btnSalvar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0099FF',
    paddingVertical: 14,
    borderRadius: 14,
    width: '80%',
    marginTop: 20,
    shadowColor: '#00E6FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 8,
  },
  btnVoltar: {
    backgroundColor: '#FF007F',
    shadowColor: '#FF6BDF',
  },
  txtBtn: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
