import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

// Yeniden kullanılabilir bileşen #2: gardırop listesindeki kıyafet kartı
export default function ClothingCard({ item, onPress, onDelete }) {
  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {item.uri ? (
        <Image source={{ uri: item.uri }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={{ fontSize: 28 }}>👕</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.category}>#{item.id.slice(-4)} · {item.category}</Text>
      </View>

      <Pressable onPress={() => onDelete(item.id)} style={styles.delete} hitSlop={8}>
        <Text style={styles.deleteText}>Sil</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  pressed: { opacity: 0.7 },
  image: { width: 64, height: 64, borderRadius: 10 },
  placeholder: { backgroundColor: '#EFE9FA', alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#222' },
  category: { color: '#777', marginTop: 2 },
  delete: { backgroundColor: '#FDE8E8', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  deleteText: { color: '#D33', fontWeight: '700' },
});
