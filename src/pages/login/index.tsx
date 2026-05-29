import React, { useState } from 'react';
import { 
  Text, 
  View, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator 
} from 'react-native';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import styles from './styles';

// Tipagem para alinhar a comunicação com o App.tsx
interface LoginProps {
  onLoginSuccess: (email: string) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function getLogin() {
    if (!email || !password) {
      return Alert.alert('Atenção', 'Informe os campos obrigatórios!');
    }
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      // Passa o e-mail digitado para o App.tsx gerir a rota
      onLoginSuccess(email);
    }, 1200);
  }

  return (
    <View style={styles.container}>
      <View style={styles.boxTop}>
        <Image 
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.text}>Bem-vindo de volta!</Text>
      </View>

      <View style={styles.boxMid}>
        <Text style={styles.titleInput}>Endereço de e-mail</Text>
        <View style={styles.boxInput}>
          <MaterialIcons name="email" size={20} color="#888888" />
          <TextInput 
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.titleInput}>Senha</Text>
        <View style={styles.boxInput}>
          <AntDesign name="lock" size={20} color="#888888" />
          <TextInput 
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
          />
        </View>
      </View>

      <View style={styles.boxBottom}>
        <TouchableOpacity style={styles.button} onPress={getLogin} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.textButton}>Entrar</Text>
          )}
        </TouchableOpacity>
        <Text style={styles.textBottom}>
          Não tem conta? <Text style={{ color: '#007BFF' }}>Crie agora</Text>
        </Text>
      </View>
    </View>
  );
}