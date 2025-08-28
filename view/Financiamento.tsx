import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from 'react-native';

import api from '../components/Api';

export default function Financiamento() {
  const [dados, setDados] = useState<any[]>([]);
  const [valor, setValor] = useState('');
  const [prazo, setPrazo] = useState('');
  const [resultado, setResultado] = useState('');

  async function buscaValor() {
    try {
      const response = await api.get('finance?key=e9057b1e');
      setDados(response.data.results);
    } catch (error) {
      console.error("Erro ao buscar taxa:", error);
    }
  }

  useEffect(() => {
    buscaValor();
  }, []);

  const taxaAno = (dados as any)?.taxes?.[0]?.cdi;

  return (
    <View style={styles.btnFin}>
      <Text style={styles.Texto}>Financiamento</Text>

      <Image
        source={require('../assets/iconmoeda.png')}
        style={styles.img}
      />

      <Text style={styles.txtFinan}>Valor:</Text>
      <TextInput
        placeholder="Valor do financiamento"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
        style={styles.Finantitulo}
      />

      <Text style={styles.txtPrazo}>Prazo (meses):</Text>
      <TextInput
        placeholder="Prazo em meses"
        value={prazo}
        onChangeText={setPrazo}
        keyboardType="numeric"
        style={styles.numT}
      />

      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          const valorNum = Number(valor);
          const prazoNum = Number(prazo);

          if (!taxaAno || !valorNum || !prazoNum) {
            setResultado("Preencha todos os campos e aguarde a taxa carregar.");
            return;
          }

          const i = Math.pow(1 + taxaAno / 100, 1 / 12) - 1;
          const p = valorNum * (i * Math.pow(1 + i, prazoNum)) / (Math.pow(1 + i, prazoNum) - 1);

          setResultado(`O valor da parcela é R$ ${p.toFixed(2)}`);
        }}
      >
        <Text style={styles.legenda}>Calcular o Financiamento</Text>
      </TouchableOpacity>

      <Text>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btnFin: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    
  },
  Texto: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  img: {
    width: 80,
    height: 80,
    marginBottom: 15,
  },
  txtFinan: {
    fontSize: 18,
    marginTop: 10,
  },
  txtPrazo: {
    fontSize: 18,
    marginTop: 10,
  },
  Finantitulo: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    width: "80%",
    marginBottom: 10,
  },
  numT: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    width: "80%",
    marginBottom: 20,
  },
  btn: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  legenda: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
