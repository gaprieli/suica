import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import styles from '../styles';
import { useNavigation } from '@react-navigation/native';

export default function Login(){
    const navegacao = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>LOGIN</Text>

            <TextInput placeholder='Email' style={styles.input} keyboardType="email-address" autoCapitalize="none" />
            <TextInput placeholder='Senha' style={styles.input} secureTextEntry={true} />

            <TouchableOpacity 
                style={styles.botao}
                onPress={ () => navegacao.navigate('Main')}
            >
                <Text style={styles.botaoTexto}>LOGIN</Text>
            </TouchableOpacity>
        </View>
    );

}