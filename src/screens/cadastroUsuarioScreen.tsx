import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import InputField from '../components/inputFields';
import CustomButton from '../components/customButtons';
import TitleText from '../components/tittleText';

const CadastroUsuarioScreen = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleCadastro = () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    Alert.alert('Usuário cadastrado!', `Nome: ${nome}\nEmail: ${email}`);
    // Aqui futuramente você integraria com backend
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TitleText title="Cadastro de Usuário" />

      <InputField
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <InputField
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <CustomButton title="Cadastrar" onPress={handleCadastro} />
    </ScrollView>
  );
};

export default CadastroUsuarioScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff3e0',
  },
});






// import React, { useState } from 'react';
// import { ScrollView, StyleSheet, Alert } from 'react-native';
// import InputField from '../components/inputFields';
// import CustomButton from '../components/customButtons';
// import TitleText from '../components/tittleText';

// const CadastroUsuarioScreen = () => {
//   const [nome, setNome] = useState('');
//   const [email, setEmail] = useState('');
//   const [senha, setSenha] = useState('');

//   const handleCadastro = () => {
//     if (!nome || !email || !senha) {
//       Alert.alert('Erro', 'Preencha todos os campos');
//       return;
//     }
//     Alert.alert('Usuário cadastrado!', `Nome: ${nome}\nEmail: ${email}`);
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <TitleText title="Cadastro de Usuário" />

//       <InputField placeholder="Digite seu nome" value={nome} onChangeText={setNome} />
//       <InputField placeholder="Digite seu email" value={email} onChangeText={setEmail} keyboardType="email-address" />
//       <InputField placeholder="Digite sua senha" value={senha} onChangeText={setSenha} secureTextEntry />

//       <CustomButton title="Cadastrar" onPress={handleCadastro} />
//     </ScrollView>
//   );
// };

// export default CadastroUsuarioScreen;

// const styles = StyleSheet.create({
//   container: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 20,
//     backgroundColor: '#fff3e0',
//   },
// });
