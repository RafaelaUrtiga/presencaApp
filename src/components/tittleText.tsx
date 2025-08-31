import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface TitleTextProps {
  title: string;
}

const TitleText: React.FC<TitleTextProps> = ({ title }) => {
  return <Text style={styles.title}>{title}</Text>;
};

export default TitleText;

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});

