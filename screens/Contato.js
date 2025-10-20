import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import styles from '../styles';

export default function Contato() {

  const handleEnviar = () => {
    Alert.alert(
      'Mensagem Enviada!',
      'Obrigado pelo seu contato. Retornaremos em breve.',
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Fale Conosco</Text>
      <Text style={styles.texto}>Tem alguma dúvida ou sugestão? Mande uma mensagem!</Text>

      <TextInput
        placeholder='Seu nome'
        style={[styles.input, { marginTop: 20 }]}
      />
      <TextInput
        placeholder='Seu e-mail'
        style={styles.input}
        keyboardType='email-address'
      />
      <TextInput
        placeholder='Sua mensagem'
        style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
        multiline={true}
        numberOfLines={4}
      />

      <TouchableOpacity style={styles.botao} onPress={handleEnviar}>
        <Text style={styles.botaoTexto}>ENVIAR</Text>
      </TouchableOpacity>
    </View>
  );
}
