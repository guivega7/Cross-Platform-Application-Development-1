import { View, Text, Image, StyleSheet, Linking, TouchableOpacity } from 'react-native';

export default function App() {
  const usuario = {
    nome: "Guilherme Vega Gomes",
    bio: "Computer Science - 3rd Semester",
    frase: "Hoje melhor que ontem, Amanhã melhor que hoje!",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Calleri_%28cropped%29.jpg/250px-Calleri_%28cropped%29.jpg",
    link: "https://on.fiap.com.br",
    link2: "https://www.linkedin.com/feed/",
  };

  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image
        source={{ uri: usuario.avatar }}
        style={styles.avatar}
      />

      {/* Nome */}
      <Text style={styles.nome}>{usuario.nome}</Text>

      {/* Bio */}
      <Text style={styles.bio}>{usuario.bio}</Text>

      {/* Frase / Stats */}
      <View style={styles.stats}>
        <Text style={styles.stat}>👥 {usuario.frase}</Text>
      </View>

      {/* Links Clicáveis */}
      <View style={styles.linkWrapper}>
        <TouchableOpacity onPress={() => Linking.openURL(usuario.link)}>
          <Text style={styles.linkText}>🔗 FIAP ON</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Linking.openURL(usuario.link2)}>
          <Text style={styles.linkText}>🔗 Meu LinkedIn</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a5a5a',
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    marginBottom: 16,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#eee',
    textAlign: 'center',
    marginBottom: 16,
  },
  stats: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  stat: {
    color: '#fff',
    fontSize: 14,
  },
  linkWrapper: {
    marginTop: 10,
    alignItems: 'center',
  },
  linkText: {
    color: '#fff',
    marginTop: 10,
    textDecorationLine: 'underline',
    fontSize: 16,
  },
});