import React from 'react';
import {View, Text, StyleSheet, } from 'react-native';
import { useEffect, useState } from 'react';

import api from './Api';

interface propsValor{
    dolar: number,
    euro: number,
    jpy: number, 
    cdi: string,
    selic: string;
}

export default  function Valor({dolar, euro,jpy, cdi, selic} : propsValor){
    const [dados, setDados] = useState <any[]>([]);

    async function buscaValor(){
        const response = await api.get('finance?key=e9057b1e');
        setDados(response.data.currencies);
    }

    useEffect(()=>{buscaValor()},[]);

    <Valor dolar={(dados as any).currencies?.USD?.buy} euro={(dados as any).currencies?.EUR?.buy} jpy={(dados as any).currencies?.JPY?.buy}
    cdi={(dados as any).taxes?.[0].cdi} selic={(dados as any).taxes?.[0].selic}/>

    return(
         <View style={styles.fundo}>
         <Text style={styles.texto}>Valor</Text>
         <Text>Dólar: {dolar}</Text>
         <Text>Euro: {euro}</Text>
         <Text>JPY: {jpy}</Text>

         <Text>CDI: {cdi}</Text>
         <Text>Selic: {selic}</Text>



        </View>
    );
}
const styles = StyleSheet.create({
    fundo:{
        width:'80%',
        borderWidth:2,
        borderRadius:30,
        padding:20,
        margin:20,

    },
    texto:{
        fontSize:20
    },
    colection:{
        
        flexDirection: 'row'
    },
    imagem:{
        marginLeft:50
    },
    imagem2:{

    }

});