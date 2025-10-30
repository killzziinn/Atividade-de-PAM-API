import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './Telas/Home';
import ListarClientes from './Telas/ListarClientes';
import TelaCadCliente from './Telas/TelaCadCliente';
import TelaEditCliente from './Telas/TelaEditCliente';

const RootStack = createNativeStackNavigator({
  screens: {
      Home: Home,
      ListarClientes:ListarClientes,
      TelaCadCliente:TelaCadCliente,
      TelaEditCliente: TelaEditCliente
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}