import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  color?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress, color = '#00796b' }) => {
  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 30,
    paddingVertical: 14,               // altura do botão
    paddingHorizontal: 50,             // largura do botão
    borderRadius: 10,                  // cantos arredondados
    shadowColor: "#000",               // cor da sombra
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,                      // sombra no Android
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: "700",
    textShadowColor: "#000",           // sombra leve no texto
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
