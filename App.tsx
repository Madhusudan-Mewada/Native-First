import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';

import './global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text, View } from 'react-native';
import Home from 'components/Home';

export default function App() {
  return (
    <SafeAreaProvider>
      <ScreenContent>
        <StatusBar />
        <Home />
      </ScreenContent>
    </SafeAreaProvider>
  );
}
