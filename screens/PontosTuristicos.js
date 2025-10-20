import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import styles from '../styles';

const pontosTuristicos = [
  {
    id: '1',
    titulo: 'Cachoeira de Staubbach',
    descricao: 'Uma das cachoeiras mais altas da Suíça, com quase 300 metros de queda livre, localizada acima do vilarejo de Lauterbrunnen.',
    imagem: require('../assets/staubbach.jpg'),
  },
  {
    id: '2',
    titulo: 'Cachoeiras de Trümmelbach',
    descricao: 'Um conjunto de dez cachoeiras glaciais dentro da montanha, acessíveis por um elevador interno. Um espetáculo da força da natureza.',
    imagem: require('../assets/trummelbach.jpg'),
  },
  {
    id: '3',
    titulo: 'Wengen',
    descricao: 'Um tradicional vilarejo alpino sem acesso para carros, oferecendo vistas deslumbrantes para o vale de Lauterbrunnen e as montanhas ao redor.',
    imagem: require('../assets/wengen.jpg'),
  },
  {
    id: '4',
    titulo: 'Mürren',
    descricao: 'Outro vilarejo encantador sem carros, situado em um terraço a 1.650 metros de altitude, é o ponto de partida para a montanha Schilthorn.',
    imagem: require('../assets/murren.jpg'),
  },
];

const PontoItem = ({ item }) => {
  return (
    <View style={estilosLocais.containerItem}>
      <Image source={item.imagem} style={estilosLocais.imagemItem} />
      <Text style={estilosLocais.tituloItem}>{item.titulo}</Text>
      <TouchableOpacity
        style={styles.botao}
        onPress={() => Alert.alert(item.titulo, item.descricao)}
      >
        <Text style={styles.botaoTexto}>Sobre</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function PontosTuristicos() {
  const renderItem = ({ item }) => <PontoItem item={item} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={pontosTuristicos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={{ width: '100%' }}
        contentContainerStyle={{ padding: 20 }}
      />
    </View>
  );
}

const estilosLocais = StyleSheet.create({
  containerItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  imagemItem: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 15,
  },
  tituloItem: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#c1271d',
    marginBottom: 10,
  },
  descricaoItem: {
    marginTop: 10,
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
});