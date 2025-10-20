import { View, Text, Image, StyleSheet } from 'react-native';
import styles from '../styles';

export default function Sobre(){

    return (
        <View style={styles.container}>
            <Image
                source={require('../assets/logo.png')}
                style={localStyles.logo}
            />
            <Text style={styles.titulo}>Sobre a SwissRoute</Text>
            <Text style={styles.texto}>
                Bem-vindo à SwissRoute, seu guia especializado nos pontos turísticos de Lauterbrunnen.
            </Text>
            <Text style={styles.texto}>
                Nossa missão é revelar os segredos e as belezas do vale de Lauterbrunnen, conectando você a cachoeiras espetaculares, vilarejos charmosos e paisagens alpinas inesquecíveis. Explore, descubra e apaixone-se por Lauterbrunnen conosco.
            </Text>
        </View>
    );

}

const localStyles = StyleSheet.create({
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        marginBottom: 20,
    },
});