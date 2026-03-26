import { StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login realizado com sucesso!</Text>
      <Text style={styles.subtext}>Bem-vindo à área logada.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0FFF4' },
  text: { fontSize: 20, fontWeight: 'bold', color: '#2DDA93' },
  subtext: { color: '#666' }
});