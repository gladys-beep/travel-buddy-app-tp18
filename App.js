
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import SearchScreen from './screens/SearchScreen';
import SearchResultScreen from './screens/SearchResultScreen';
import FavoritesScreen from './screens/FavoritesScreen';

import { FavoritesProvider, FavoritesContext } from './FavoritesContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#00b894' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: '🏠 Home' }}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: '📍 Destination Detail' }}
      />
    </Stack.Navigator>
  );
}

function SearchStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#00b894' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: '🔍 Search' }}
      />

      <Stack.Screen
        name="SearchResults"
        component={SearchResultScreen}
        options={{ title: 'Search Results' }}
      />
    </Stack.Navigator>
  );
}

function TabNavigator() {
  return (
    <FavoritesContext.Consumer>
      {({ favorites }) => (
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,

            tabBarIcon: ({ color, size }) => {
              let iconName;

              if (route.name === 'HomeTab') iconName = 'home';
              if (route.name === 'SearchTab') iconName = 'search';
              if (route.name === 'FavoritesTab') iconName = 'heart';

              return (
                <Ionicons
                  name={iconName}
                  size={size}
                  color={color}
                />
              );
            },

            tabBarActiveTintColor: '#00b894',
            tabBarInactiveTintColor: '#999',

            tabBarStyle: {
              backgroundColor: '#f5f5f5',
              paddingBottom: 5,
            },
          })}
        >
          <Tab.Screen
            name="HomeTab"
            component={HomeStackNavigator}
            options={{ title: 'Home' }}
          />

          <Tab.Screen
            name="SearchTab"
            component={SearchStackNavigator}
            options={{ title: 'Search' }}
          />

          <Tab.Screen
            name="FavoritesTab"
            component={FavoritesScreen}
            options={{
              title: 'Favorites',
              tabBarBadge: favorites.length > 0
                ? favorites.length
                : undefined,
            }}
          />
        </Tab.Navigator>
      )}
    </FavoritesContext.Consumer>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </FavoritesProvider>
  );
}