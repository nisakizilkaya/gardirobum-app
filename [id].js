import { View, Text, Image, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function DetailsScreen() {
  // Ana ekrandan route params ile gelen veri (yeni eklenen kayıtlar da sorunsuz görünür)
  const { id, name, category, uri } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      {uri ? (
        <Image source={{ uri }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={{ fontSize: 64 }}>👕</Text>
        </View>
      )}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.meta}>Kategori: {category}</Text>
      <Text style={styles.meta}>ID: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20, backgroundColor: '#F7F5FB' },
  image: { width: '100%', height: 320, borderRadius: 16, marginBottom: 20 },
  placeholder: { backgroundColor: '#EFE9FA', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 24, fontWeight: '800', color: '#222' },
  meta: { fontSize: 16, color: '#666', marginTop: 6 },
});
