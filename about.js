import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kombin Asistanı 👗</Text>
      <Text style={styles.text}>
        "Bugün ne giyeceğim?" sorusuna hızlı çözüm. Kıyafetlerini fotoğraflayıp gardırobuna ekle,
        kategorilerle düzenle ve tek dokunuşla kombin önerisi al. Pinterest ile ilham bul.
      </Text>
      <Text style={styles.small}>Sürüm 1.0 · React Native + Expo Router</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F7F5FB', justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 12 },
  text: { fontSize: 16, lineHeight: 24, color: '#444' },
  small: { marginTop: 24, color: '#999' },
});
