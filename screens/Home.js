import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import styles from '../styles';
import { useNavigation } from '@react-navigation/native';

export default function Home(){
    const navegacao = useNavigation();

    return (
        <ImageBackground 
            source={require('../assets/staubbach.jpg')} 
            style={estilosLocais.fundo}
            resizeMode="cover"
        >
            <View style={estilosLocais.camada}>
                <Text style={estilosLocais.tituloBoasVindas}>Bem-vindo à SwissRoute</Text>
                <Text style={estilosLocais.textoBoasVindas}>Seu guia para o paraíso alpino de Lauterbrunnen.</Text>
                
                <View style={estilosLocais.containerBotoes}>
                    <TouchableOpacity 
                        style={styles.botao}
                        onPress={() => navegacao.navigate('Pontos Turísticos')}
                    >
                        <Text style={styles.botaoTexto}>Explorar Pontos Turísticos</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.botao, {marginTop: 15}]}
                        onPress={() => navegacao.navigate('Mapa')}
                    >
                        <Text style={styles.botaoTexto}>Ver no Mapa</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={estilosLocais.botaoSair}
                        onPress={() => navegacao.navigate('Login')}
                    >
                        <Text style={estilosLocais.textoBotaoSair}>Sair</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackground>
    );
}

const estilosLocais = StyleSheet.create({
    fundo: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    camada: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    tituloBoasVindas: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 10,
    },
    textoBoasVindas: {
        fontSize: 18,
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 40,
    },
    containerBotoes: {
        width: '100%',
        alignItems: 'center',
    },
    botaoSair: {
        marginTop: 30,
        padding: 10,
    },
    textoBotaoSair: {
        fontSize: 16,
        color: '#FFFFFF',
        textDecorationLine: 'underline',
    }
});