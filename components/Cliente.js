
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Cliente({ id, nome, cpf, saldo, onEditar, onExcluir }) {
  return (
    <>
      <Text style={styles.texto}>ID: {id}</Text>
      <Text style={styles.texto}>Nome: {nome}</Text>
      <Text style={styles.texto}>CPF: {cpf}</Text>
      <Text style={styles.texto}>Saldo: {saldo}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn2} onPress={onEditar}>
          <Text style={styles.txtBtn}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn1} onPress={onExcluir}>
          <Text style={styles.txtBtn}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 20,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  btn1: {
    backgroundColor: '#E41b40FF',
    padding: 10,
    borderRadius: 5,
  },
  btn2: {
    backgroundColor: '#181fdbaa',
    padding: 10,
    borderRadius: 5,
  },
  txtBtn: {
    color: '#fff',
    fontWeight: 'bold',
  },
});