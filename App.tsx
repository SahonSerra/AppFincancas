import * as React from 'react';

import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// 1º passo: npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated
// 2º passo: npm i axios



import Home from './view/Home';
import Financiamento from './view/Financiamento';
import Investimento from './view/Investimento';






const RootStack = createNativeStackNavigator({
  screens: {

    Home: Home,
    Financiamento: Financiamento, // aba financiamento 
    Investimento: Investimento, // aba Investimento
  
   
    
  }
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}