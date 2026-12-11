import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#fff' },
        headerTintColor: '#6C4AB6',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Gardırobum' }} />
      <Stack.Screen name="details/[id]" options={{ title: 'Kıyafet Detayı' }} />
      <Stack.Screen name="outfit" options={{ title: 'Kombin Önerisi' }} />
      <Stack.Screen name="about" options={{ title: 'Hakkında' }} />
    </Stack>
  );
}
