import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native'; // cria a navegação entre telas 

import Api from '../components/Api'; // uso da Api
import Valor from '../components/Valor'; // uso da chave


export default function Home() {
  const navigation = useNavigation();
  const [dados, setDados] = useState<any>({});

  async function buscaValor() {
    try {
      const response = await Api.get('finance?key=e9057b1e');
      setDados(response.data); // agora salva os dados no estado
    } catch (error) {
      console.log("Erro ao buscar valores:", error);
    }
  }

  useEffect(() => {
    buscaValor();
  }, []);

  return (
    <View style={styles.bloco}>
      <Text style={styles.titulo}>Seja bem-vindo</Text>

      <Image
        source={require('../assets/dinheiroicon.png')}
        style={styles.img} 
      />

        
      <Text>Dólar: {dados?.currencies?.USD?.buy}</Text> 
      <Text>Euro: {dados?.currencies?.EUR?.buy}</Text>
      <Text>JPY: {dados?.currencies?.JPY?.buy}</Text>

      <Text>CDI: {dados?.taxes?.[0]?.cdi}%</Text>
      <Text>SELIC: {dados?.taxes?.[0]?.selic}%</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Financiamento' as never)} // botoes 
      >
        <Text style={styles.textoB}>Financiamento</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate('Investimento' as never)}
      >
        <Text style={styles.textoB}>Investimento</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'orange',
  },

  titulo: {
    fontSize: 40,
  },

  btn: {
    backgroundColor: 'green',
    width: '80%',
    padding: 10,
    marginBottom: 20,
    marginTop: 20,
    borderRadius: 20,
  },

  textoB: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },

  img: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
});
