import { Pressable, Text, StyleSheet } from 'react-native';

// Yeniden kullanılabilir bileşen #1: kategori / filtre butonu
export default function CategoryChip({ label, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive, // aktif filtre stili
        pressed && styles.chipPressed, // basılma stili
      ]}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#EFE9FA',
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: { backgroundColor: '#6C4AB6' },
  chipPressed: { opacity: 0.6 },
  text: { color: '#6C4AB6', fontWeight: '600' },
  textActive: { color: '#fff' },
});
