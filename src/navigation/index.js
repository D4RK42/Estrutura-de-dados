import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Usuário
import SplashScreen from '../screens/usuario/SplashScreen';
import OnboardingScreen from '../screens/usuario/OnboardingScreen';
import LoginScreen from '../screens/usuario/LoginScreen';
import HomeScreen from '../screens/usuario/HomeScreen';
import BuscarRemediosScreen from '../screens/usuario/BuscarRemediosScreen';
import DetalhesProdutoScreen from '../screens/usuario/DetalhesProdutoScreen';
import CarrinhoScreen from '../screens/usuario/CarrinhoScreen';
import EnderecoScreen from '../screens/usuario/EnderecoScreen';
import PagamentoScreen from '../screens/usuario/PagamentoScreen';
import ConfirmarPedidoScreen from '../screens/usuario/ConfirmarPedidoScreen';
import AcompanharPedidoScreen from '../screens/usuario/AcompanharPedidoScreen';
import PedidoEmRotaScreen from '../screens/usuario/PedidoEmRotaScreen';
import PedidoEntregueScreen from '../screens/usuario/PedidoEntregueScreen';
import AvaliarPedidoScreen from '../screens/usuario/AvaliarPedidoScreen';
import FavoritosScreen from '../screens/usuario/FavoritosScreen';
import NotificacoesScreen from '../screens/usuario/NotificacoesScreen';
import SuporteScreen from '../screens/usuario/SuporteScreen';
import PerfilScreen from '../screens/usuario/PerfilScreen';
import FiltrosScreen from '../screens/usuario/FiltrosScreen';

// Entregador
import LoginEntregadorScreen from '../screens/entregador/LoginEntregadorScreen';
import EntregadorHomeScreen from '../screens/entregador/EntregadorHomeScreen';
import NovaEntregaScreen from '../screens/entregador/NovaEntregaScreen';
import RotaOtimizadaScreen from '../screens/entregador/RotaOtimizadaScreen';
import DetalhesEntregaScreen from '../screens/entregador/DetalhesEntregaScreen';
import EntregaConcluídaScreen from '../screens/entregador/EntregaConcluídaScreen';
import GanhosScreen from '../screens/entregador/GanhosScreen';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Usuário */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BuscarRemedios" component={BuscarRemediosScreen} />
        <Stack.Screen name="DetalhesProduto" component={DetalhesProdutoScreen} />
        <Stack.Screen name="Carrinho" component={CarrinhoScreen} />
        <Stack.Screen name="Endereco" component={EnderecoScreen} />
        <Stack.Screen name="Pagamento" component={PagamentoScreen} />
        <Stack.Screen name="ConfirmarPedido" component={ConfirmarPedidoScreen} />
        <Stack.Screen name="AcompanharPedido" component={AcompanharPedidoScreen} />
        <Stack.Screen name="PedidoEmRota" component={PedidoEmRotaScreen} />
        <Stack.Screen name="PedidoEntregue" component={PedidoEntregueScreen} />
        <Stack.Screen name="AvaliarPedido" component={AvaliarPedidoScreen} />
        <Stack.Screen name="Favoritos" component={FavoritosScreen} />
        <Stack.Screen name="Notificacoes" component={NotificacoesScreen} />
        <Stack.Screen name="Suporte" component={SuporteScreen} />
        <Stack.Screen name="Perfil" component={PerfilScreen} />
        <Stack.Screen name="Filtros" component={FiltrosScreen} />

        {/* Entregador */}
        <Stack.Screen name="LoginEntregador" component={LoginEntregadorScreen} />
        <Stack.Screen name="EntregadorHome" component={EntregadorHomeScreen} />
        <Stack.Screen name="NovaEntrega" component={NovaEntregaScreen} />
        <Stack.Screen name="RotaOtimizada" component={RotaOtimizadaScreen} />
        <Stack.Screen name="DetalhesEntrega" component={DetalhesEntregaScreen} />
        <Stack.Screen name="EntregaConcluida" component={EntregaConcluídaScreen} />
        <Stack.Screen name="Ganhos" component={GanhosScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}