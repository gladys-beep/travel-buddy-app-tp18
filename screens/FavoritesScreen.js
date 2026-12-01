
import React, { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { FavoritesContext } from '../FavoritesContext';

function FavoritesScreen() {
  const { favorites, removeFavorite } = useContext(FavoritesContext);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          marginBottom: 20,
          marginTop: 10,
        }}>
          ❤️ My Favorites
        </Text>

        {favorites.length === 0 ? (
          <Text style={{ color: '#999' }}>
            No favorites yet. Add destinations from Home!
          </Text>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={{
                backgroundColor: '#ffe8e8',
                marginBottom: 12,
                borderRadius: 8,
                overflow: 'hidden',
              }}>
                <Image
                  source={{ uri: item.image }}
                  style={{
                    width: '100%',
                    height: 130,
                  }}
                />

                <View style={{ padding: 12 }}>
                  <Text style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#d32f2f',
                  }}>
                    ❤️ {item.name}
                  </Text>

                  <Text style={{
                    color: '#666',
                    marginTop: 4,
                  }}>
                    📍 {item.location}
                  </Text>

                  <Text style={{
                    color: '#00b894',
                    marginTop: 4,
                  }}>
                    ⭐ {item.rating}
                  </Text>

                  <TouchableOpacity
                    onPress={() => removeFavorite(item.id)}
                    style={{
                      backgroundColor: '#d32f2f',
                      padding: 10,
                      borderRadius: 6,
                      marginTop: 10,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{
                      color: '#fff',
                      fontWeight: 'bold',
                    }}>
                      Remove Favorite
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

export default FavoritesScreen;