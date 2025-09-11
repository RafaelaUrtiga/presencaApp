import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import LoginScreen from './src/screens/loginScreen';
import CadastroUsuarioScreen from './src/screens/cadastroUsuarioScreen';
import CadastroAssistidoScreen from './src/screens/cadastroAssistidoScreen';
import CadastroPresencaScreen from './src/screens/cadastroPresencaScreen';


export default function App() {
  return (
    <View style={styles.container}>

      
      <CadastroAssistidoScreen/>
      {/*
      <LoginScreen/>
      <CadastroUsuarioScreen/>
      <CadastroPresencaScreen/>
      */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

