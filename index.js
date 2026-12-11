import { useState } from 'react';
import {
  View, Text, TextInput, Pressable, FlatList, Image, StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import ClothingCard from '../components/ClothingCard';
import CategoryChip from '../components/CategoryChip';
import { CATEGORIES, generateOutfit } from '../utils/outfit';
import { notify } from '../utils/notify';

export default function HomeScreen() {
  const router = useRouter();

  // ---- STATE (tüm veri burada, Context yok) ----
  const [items, setItems] = useState([
    { id: '1001', name: 'Beyaz Tişört', category: 'Üst', uri: '' },
    { id: '1002', name: 'Mavi Kot Pantolon', category: 'Alt', uri: '' },
    { id: '1003', name: 'Beyaz Spor Ayakkabı', category: 'Ayakkabı', uri: '' },
  ]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Üst');
  const [photoUri, setPhotoUri] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tümü');

  // ---- FOTOĞRAF SEÇ / ÇEK ----
  const pickFromGallery = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!res.canceled) setPhotoUri(res.assets[0].uri);
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      notify('İzin gerekli', 'Fotoğraf çekmek için kamera izni vermelisin.');
      return;
    }
    const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!res.canceled) setPhotoUri(res.assets[0].uri);
  };

  // ---- EKLE (immutable: yeni dizi üretilir) ----
  const addItem = () => {
    if (name.trim() === '') {
      notify('Eksik bilgi', 'Kıyafete bir isim ver.');
      return;
    }
    const newItem = {
      id: Date.now().toString(), // fotoğrafa/kıyafete atanan benzersiz id
      name: name.trim(),
      category,
      uri: photoUri,
    };
    setItems((prev) => [newItem, ...prev]);
    setName('');
    setPhotoUri('');
  };

  // ---- SİL (filter ile yeni dizi) ----
  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // ---- DETAY: veriyi route params ile aktar ----
  const openDetails = (item) => {
    router.push({
      pathname: '/details/[id]',
      params: { id: item.id, name: item.name, category: item.category, uri: item.uri },
    });
  };

  // ---- KOMBİN OLUŞTUR ----
  const createOutfit = () => {
    const outfit = generateOutfit(items);
    if (!outfit) {
      notify('Yetersiz gardırop', 'Kombin için en az 1 "Üst" ve 1 "Alt" kıyafet ekle.');
      return;
    }
    router.push({ pathname: '/outfit', params: { items: JSON.stringify(outfit) } });
  };

  // ---- FİLTRELEME: kategori + metin araması ----
  const filtered = items.filter((item) => {
    const matchCategory = filter === 'Tümü' || item.category === filter;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Not: JSX elemanı olarak veriyoruz ki TextInput odağı kaybetmesin
  const header = (
    <View>
      <View style={styles.form}>
        <Text style={styles.title}>Kıyafet Ekle</Text>

        <View style={styles.row}>
          <Pressable style={styles.photoBtn} onPress={takePhoto}>
            <Text style={styles.photoBtnText}>📷 Fotoğraf Çek</Text>
          </Pressable>
          <Pressable style={styles.photoBtn} onPress={pickFromGallery}>
            <Text style={styles.photoBtnText}>🖼️ Fotoğraf Seç</Text>
          </Pressable>
        </View>

        {photoUri !== '' && <Image source={{ uri: photoUri }} style={styles.preview} />}

        <TextInput
          style={styles.input}
          placeholder="Kıyafet adı (ör. Siyah Bluz)"
          value={name}
          onChangeText={setName}
        />

        <View style={styles.row}>
          {CATEGORIES.map((c) => (
            <CategoryChip key={c} label={c} active={category === c} onPress={() => setCategory(c)} />
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.7 }]}
          onPress={addItem}
        >
          <Text style={styles.addBtnText}>Gardırobuma Ekle</Text>
        </Pressable>
      </View>

      <Pressable
        style={({ pressed }) => [styles.outfitBtn, pressed && { opacity: 0.7 }]}
        onPress={createOutfit}
      >
        <Text style={styles.outfitBtnText}>✨ Kombin Oluştur</Text>
      </Pressable>

      <TextInput
        style={styles.input}
        placeholder="Gardıropta ara..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.row}>
        {['Tümü', ...CATEGORIES].map((c) => (
          <CategoryChip key={c} label={c} active={filter === c} onPress={() => setFilter(c)} />
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ClothingCard item={item} onPress={openDetails} onDelete={deleteItem} />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={<Text style={styles.empty}>Gardırobun boş görünüyor 👗</Text>}
        contentContainerStyle={{ padding: 16 }}
        keyboardShouldPersistTaps="handled"
      />
      <Pressable onPress={() => router.push('/about')} style={styles.aboutLink}>
        <Text style={{ color: '#6C4AB6', fontWeight: '600' }}>Hakkında</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F5FB' },
  form: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 14 },
  title: { fontSize: 18, fontWeight: '800', marginBottom: 10, color: '#222' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  photoBtn: { flex: 1, backgroundColor: '#EFE9FA', padding: 12, borderRadius: 10, alignItems: 'center', marginRight: 8, marginBottom: 8 },
  photoBtnText: { color: '#6C4AB6', fontWeight: '700' },
  preview: { width: '100%', height: 180, borderRadius: 12, marginBottom: 10 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#E5E0F0' },
  addBtn: { backgroundColor: '#6C4AB6', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  addBtnText: { color: '#fff', fontWeight: '800' },
  outfitBtn: { backgroundColor: '#E94E77', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 14 },
  outfitBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  empty: { textAlign: 'center', color: '#888', marginTop: 30, fontSize: 16 },
  aboutLink: { alignItems: 'center', padding: 12 },
});
