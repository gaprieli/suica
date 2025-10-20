import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import {FontAwesome6} from '@react-native-vector-icons/fontawesome6';

import Login from './screens/Login';
import Home from './screens/Home';
import PontosTuristicos from './screens/PontosTuristicos';
import DicasUsuario from './screens/DicasUsuario';
import Sobre from './screens/Sobre';
import Map from './screens/Map';

const Aba = createBottomTabNavigator();
const Pilha = createStackNavigator();

function AbasPrincipais() {
  return (
      <Aba.Navigator
        screenOptions={{
          tabBarActiveTintColor : '#D52B1E',
          tabBarInactiveTintColor: '#333333',
          headerStyle: { backgroundColor: '#D52B1E' },
          headerTintColor: '#FFFFFF',
          tabBarStyle: { backgroundColor: '#FFFFFF' },
          tabBarShowLabel: true ,
        }}
      >

        <Aba.Screen
          name='Página Inicial' 
          component={Home}
          options={{
            tabBarIcon: ({selecionado}) =>
              <FontAwesome6 
                name='house' 
                size={20} 
                iconStyle='solid' 
                color={selecionado ? '#D52B1E' : '#333333'}
              />
          }}
        />
        
        <Aba.Screen
          name='Pontos Turísticos'
          component={PontosTuristicos}
          options={{
            tabBarIcon: ({selecionado}) =>
              <FontAwesome6 
                name='sliders' 
                size={20} 
                iconStyle='solid' 
                color={selecionado ? '#D52B1E' : '#333333'}
              />
          }}
        />
        <Aba.Screen
          name='Mapa'
          component={Map}
          options={{
            tabBarIcon: ({selecionado}) =>
              <FontAwesome6
                name='map-location-dot'
                size={20}
                iconStyle='solid'
                color={selecionado ? '#D52B1E' : '#333333'}
              />
          }}
        />
        <Aba.Screen
          name='Sua Dica'
          component={DicasUsuario}
          options={{
            tabBarIcon: ({selecionado}) =>
              <FontAwesome6
                name='lightbulb'
                size={20}
                iconStyle='regular'
                color={selecionado ? '#D52B1E' : '#333333'}
              />
          }}
        />
        <Aba.Screen
          name='Sobre'          
          component={Sobre}
          options={{
            tabBarIcon: ({selecionado}) =>
              <FontAwesome6 
                name='circle-info'
                size={20}
                iconStyle='solid' 
                color={selecionado ? '#D52B1E' : '#333333'}
              />
          }}
        />
      </Aba.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Pilha.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Pilha.Screen name="Login" component={Login} />
        <Pilha.Screen name="Main" component={AbasPrincipais} />
      </Pilha.Navigator>
    </NavigationContainer>
  );
}
