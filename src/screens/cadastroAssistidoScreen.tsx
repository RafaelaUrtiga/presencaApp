import React, { useState } from 'react';
import { ScrollView, StyleSheet, Alert } from 'react-native';
import InputField from '../components/inputFields';
import CustomButton from '../components/customButtons';
import TitleText from '../components/tittleText';

const CadastroAssistidoScreen = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [turma, setTurma] = useState('');

  const handleCadastro = () => {
    if (!nome || !email || !idade || !turma) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    Alert.alert(
      'Aluno cadastrado!',
      `Nome: ${nome}\nEmail: ${email}\nIdade: ${idade}\nTurma: ${turma}`
    );

  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TitleText title="Cadastro de Aluno" />

      <InputField placeholder="Nome do aluno" value={nome} onChangeText={setNome} />

      <InputField
        placeholder="Email do aluno"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        placeholder="Idade"
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      <InputField placeholder="Turma" value={turma} onChangeText={setTurma} />

      <CustomButton title="Cadastrar" onPress={handleCadastro} />
    </ScrollView>
  );
};

export default CadastroAssistidoScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#e8f5e9',
  },
});
