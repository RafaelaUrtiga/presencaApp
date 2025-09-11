import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import InputField from '../components/inputFields';
import CustomButton from '../components/customButtons';
import TitleText from '../components/tittleText';

const CadastroPresencaScreen = () => {
  const [aluno, setAluno] = useState('');
  const [motivo, setMotivo] = useState<'Sim' | 'Não' | 'Falta Justificada' | ''>('');
  const [justificativa, setJustificativa] = useState('');

  const handleCadastro = () => {
    if (!aluno || !motivo || (motivo === 'Falta Justificada' && !justificativa)) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios');
      return;
    }
    Alert.alert(
      'Presença registrada!',
      `Aluno: ${aluno}\nMotivo: ${motivo}${motivo === 'Falta Justificada' ? `\nJustificativa: ${justificativa}` : ''}`
    );
    // Futuramente, você integraria com backend
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TitleText title="Cadastro de Presença" />

      <InputField placeholder="Nome do aluno" value={aluno} onChangeText={setAluno} />

      <View style={styles.buttonGroup}>
        {['Sim', 'Não', 'Falta Justificada'].map((item) => (
          <CustomButton
            key={item}
            title={item}
            color={motivo === item ? '#00796b' : '#ccc'}
            onPress={() => setMotivo(item as 'Sim' | 'Não' | 'Falta Justificada')}
          />
        ))}
      </View>

      {motivo === 'Falta Justificada' && (
        <InputField
          placeholder="Digite a justificativa"
          value={justificativa}
          onChangeText={setJustificativa}
        />
      )}

      <CustomButton title="Registrar Presença" onPress={handleCadastro} />
    </ScrollView>
  );
};

export default CadastroPresencaScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f3e5f5',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
});
