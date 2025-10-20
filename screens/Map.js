import { View, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import styles from '../styles';

export default function Map() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pontos Turísticos de Lauterbrunnen</Text>

      <MapView
        style={{ width: '100%', height: '80%'}}
        initialRegion={{
          latitude: 46.5958,
          longitude: 7.9085,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        mapType='hybrid'
      >
        <Marker
          title='Cachoeira de Staubbach'
          description='Uma das cachoeiras mais altas da Suíça, com quase 300 metros de queda.'
          coordinate={{
            latitude: 46.5900,
            longitude: 7.9056,
          }}
        />
        <Marker
          title='Cachoeiras de Trümmelbach'
          description='Dez cachoeiras glaciais dentro da montanha, acessíveis por elevador.'
          coordinate={{
            latitude: 46.5711,
            longitude: 7.9139,
          }}
        />
        <Marker
          title='Wengen'
          description='Vilarejo alpino sem carros, com vistas deslumbrantes para o vale.'
          coordinate={{
            latitude: 46.6060,
            longitude: 7.9215,
          }}
        />
        <Marker
          title='Mürren'
          description='Outro vilarejo encantador, ponto de partida para a montanha Schilthorn.'
          coordinate={{
            latitude: 46.5595,
            longitude: 7.8922,
          }}
        />
      </MapView>
    </View>
  );
}