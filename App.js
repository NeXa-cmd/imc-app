import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const imcCategories = {
  maigreur: { 
    title: 'Maigreur', 
    source: require('./photos/maigre.png'),
    range: 'IMC < 18.5',
    description: 'Vous êtes en insuffisance pondérale'
  },
  normal: { 
    title: 'Poids Normal', 
    source: require('./photos/normal.png'),
    range: '18.5 ≤ IMC < 25',
    description: 'Votre poids est idéal'
  },
  surpoids: { 
    title: 'Surpoids', 
    source: require('./photos/surpoids.png'),
    range: '25 ≤ IMC < 30',
    description: 'Vous êtes en surpoids'
  },
  obese: { 
    title: 'Obésité', 
    source: require('./photos/obese.png'),
    range: '30 ≤ IMC < 35',
    description: 'Vous êtes en obésité modérée'
  },
  obeseSevere: { 
    title: 'Obésité Sévère', 
    source: require('./photos/t_obese.png'),
    range: 'IMC ≥ 35',
    description: 'Vous êtes en obésité sévère'
  }
};

export default function App() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [imc, setImc] = useState(null);
  const [categorie, setCategorie] = useState(null);

  const calculerIMC = () => {
    const poidsNum = parseFloat(poids);
    const tailleNum = parseFloat(taille);

    if (!poidsNum || !tailleNum || poidsNum <= 0 || tailleNum <= 0) {
      Alert.alert('Erreur', 'Veuillez entrer un poids et une taille valides');
      return;
    }

    const imcCalcule = poidsNum / (tailleNum * tailleNum);
    setImc(imcCalcule);

    let categorieResultat;
    if (imcCalcule < 18.5) {
      categorieResultat = imcCategories.maigreur;
    } else if (imcCalcule < 25) {
      categorieResultat = imcCategories.normal;
    } else if (imcCalcule < 30) {
      categorieResultat = imcCategories.surpoids;
    } else if (imcCalcule < 35) {
      categorieResultat = imcCategories.obese;
    } else {
      categorieResultat = imcCategories.obeseSevere;
    }

    setCategorie(categorieResultat);
  };

  const reset = () => {
    setPoids('');
    setTaille('');
    setImc(null);
    setCategorie(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Calculateur d'IMC</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Poids (kg):</Text>
          <TextInput
            style={styles.input}
            value={poids}
            onChangeText={setPoids}
            placeholder="Entrez votre poids"
            keyboardType="numeric"
          />
          
          <Text style={styles.label}>Taille (m):</Text>
          <TextInput
            style={styles.input}
            value={taille}
            onChangeText={setTaille}
            placeholder="Entrez votre taille (ex: 1.75)"
            keyboardType="numeric"
          />
          
          <TouchableOpacity style={styles.button} onPress={calculerIMC}>
            <Text style={styles.buttonText}>Calculer IMC</Text>
          </TouchableOpacity>
          
          {imc && (
            <TouchableOpacity style={styles.resetButton} onPress={reset}>
              <Text style={styles.resetButtonText}>Recommencer</Text>
            </TouchableOpacity>
          )}
        </View>

        {imc && categorie && (
          <View style={styles.resultContainer}>
            <View style={styles.unifiedResultContainer}>
              <Text style={styles.imcLabel}>Votre IMC</Text>
              <Text style={styles.imcValue}>{imc.toFixed(1)}</Text>
              <Text style={styles.imcRange}>{categorie.range}</Text>
              
              <View style={styles.separator} />
              
              <Text style={styles.photoTitle}>{categorie.title}</Text>
              <Text style={styles.description}>{categorie.description}</Text>
              
              <Image source={categorie.source} style={styles.photo} resizeMode="contain" />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#2c3e50',
  },
  inputContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#34495e',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#3498db',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#95a5a6',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  resultContainer: {
    marginTop: 10,
  },
  unifiedResultContainer: {
    backgroundColor: '#ecf0f1',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3498db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imcLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 10,
  },
  imcValue: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#e74c3c',
    marginBottom: 10,
  },
  imcRange: {
    fontSize: 16,
    textAlign: 'center',
    color: '#7f8c8d',
    fontWeight: '500',
    marginBottom: 15,
  },
  separator: {
    width: '80%',
    height: 1,
    backgroundColor: '#bdc3c7',
    marginVertical: 15,
  },
  photoTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: '#2c3e50',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#7f8c8d',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  photo: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginTop: 5,
  },
});