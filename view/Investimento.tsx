import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function Investimento() {
  const [valorInicial, setValorInicial] = useState("");
  const [aporteMensal, setAporteMensal] = useState("");
  const [meses, setMeses] = useState("");
  const [taxaAno, setTaxaAno] = useState("");
  const [montanteFinal, setMontanteFinal] = useState<string | null>(null);

  const calcular = () => {
    const vi = parseFloat(valorInicial);
    const aporte = parseFloat(aporteMensal);
    const n = parseInt(meses);
    const t = parseFloat(taxaAno);

    if (isNaN(vi) || isNaN(aporte) || isNaN(n) || isNaN(t)) {
      setMontanteFinal("Preencha todos os campos corretamente.");
      return;
    }

    const taxaMes = Math.pow(1 + t / 100, 1 / 12) - 1;

    let montante = vi;
    for (let i = 0; i < n; i++) {
      montante = montante * (1 + taxaMes) + aporte;
    }

    const formatado = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(montante);

    setMontanteFinal(formatado);
  };

  return (
    <View style={styles.bloco}>
      <Text style={styles.Texto}>Investimento</Text>

      <Image
        source={require("../assets/porquinhoicon.png")}
        style={styles.img}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor Inicial"
        keyboardType="numeric"
        value={valorInicial}
        onChangeText={setValorInicial}
      />

      <TextInput
        style={styles.input}
        placeholder="Aporte Mensal"
        keyboardType="numeric"
        value={aporteMensal}
        onChangeText={setAporteMensal}
      />

      <TextInput
        style={styles.input}
        placeholder="Meses"
        keyboardType="numeric"
        value={meses}
        onChangeText={setMeses}
      />

      <TextInput
        style={styles.input}
        placeholder="Taxa ao ano (%)"
        keyboardType="numeric"
        value={taxaAno}
        onChangeText={setTaxaAno}
      />

      <TouchableOpacity style={styles.btn} onPress={calcular}>
        <Text style={styles.textoBtn}>Calcular</Text>
      </TouchableOpacity>

      {montanteFinal && (
        <View>
          <Text style={styles.resultado}>{montanteFinal}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    flex: 1,
    alignItems: "center",
    marginTop: 40,
  },
  Texto: {
    fontSize: 30,
    marginBottom: 20,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    marginTop: 20,
    width: "80%",
    fontSize: 20,
    
  },
  btn: {
    
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    marginTop: 30,
    width: "80%",
    alignItems: "center",
    
    
    
  },
  textoBtn: {
    fontSize: 22,
    color: "red",
    
    
  },
  resultado: {
    paddingTop: 40,
    fontSize: 28,
    fontWeight: "bold",
    
  },
  img: {
    width: 80,
    height: 80,
    marginBottom: 20,
  },
});
