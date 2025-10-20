import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import styles from '../styles';

export default function DicasUsuario() {
  const [nome, setNome] = useState('');
  const [lugar, setLugar] = useState('');
  const [dica, setDica] = useState('');

  const aoPressionarEnviar = () => {
    if (!nome || !lugar || !dica) {
      Alert.alert('Campos Vazios', 'Por favor, preencha todos os campos.');
      return;
    }

    Alert.alert(
      'Dica Enviada!',
      'Obrigado por compartilhar sua sugestão com outros viajantes!',
      [{ text: 'OK' }]
    );
    setNome('');
    setLugar('');
    setDica('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.titulo}>Compartilhe sua Dica!</Text>
      <Text style={styles.texto}>Ajude outros viajantes com suas sugestões sobre Lauterbrunnen.</Text>

      <TextInput
        placeholder='Seu nome'
        style={[styles.input, { marginTop: 20 }]}
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        placeholder='Lugar da dica'
        style={styles.input}
        value={lugar}
        onChangeText={setLugar}
      />
      <TextInput
        placeholder='Escreva sua dica aqui...'
        style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
        multiline={true}
        numberOfLines={4}
        value={dica}
        onChangeText={setDica}
      />

      <TouchableOpacity style={styles.botao} onPress={aoPressionarEnviar}>
        <Text style={styles.botaoTexto}>ENVIAR DICA</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
