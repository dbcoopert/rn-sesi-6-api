import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MovieListScreen from './src/screens/MovieListScreen';
import MovieDetailScreen from './src/screens/MovieDetailScreen';
import SongListScreen from './src/screens/SongListScreen';
import SongDetailScreen from './src/screens/SongDetailScreen';
import { Text } from 'react-native';

export type RootStackParamList = {
  MovieList: undefined;
  MovieDetail: { id: string; title?: string };
  SongList: undefined;
  SongDetail: { id: string; title?: string; track?: string; url?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MovieStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MovieList" component={MovieListScreen} options={{ title: 'Movies' }} />
      <Stack.Screen name="MovieDetail" component={MovieDetailScreen} options={({ route }) => ({ title: route.params?.title || 'Detail' })} />
    </Stack.Navigator>
  );
}

function SongStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="SongList" component={SongListScreen} options={{ title: 'Songs' }} />
      <Stack.Screen name="SongDetail" component={SongDetailScreen} options={({ route }) => ({ title: route.params?.title || 'Player' })} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Movies" component={MovieStack} options={{ tabBarLabel: 'Movies' }} />
        <Tab.Screen name="Songs" component={SongStack} options={{ tabBarLabel: 'Songs' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
