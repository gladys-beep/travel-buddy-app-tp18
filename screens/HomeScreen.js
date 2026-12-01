
import React, { useContext } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';

import { FavoritesContext } from '../FavoritesContext';

// Sample destination data
const destinations = [
  {
    id: 1,
    name: 'Bali',
    location: 'Bali, Indonesia',
    price: 'Rp 1.500.000',
    description: 'Pulau dewata dengan pantai eksotis',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
  },
  {
    id: 2,
    name: 'Jakarta',
    location: 'Jakarta, Indonesia',
    price: 'Rp 800.000',
    description: 'Ibu kota dengan kehidupan malam seru',
    rating: 3.9,
    image: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800',
  },
  {
    id: 3,
    name: 'Yogyakarta',
    location: 'Yogyakarta, Indonesia',
    price: 'Rp 900.000',
    description: 'Kota budaya dengan sejarah panjang',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?w=800',
  },
  {
    id: 4,
    name: 'Lombok',
    location: 'Nusa Tenggara Barat, Indonesia',
    price: 'Rp 1.200.000',
    description: 'Pantai indah dan pemandangan alam',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800',
  },
  {
    id: 5,
    name: 'Raja Ampat',
    location: 'Papua Barat, Indonesia',
    price: 'Rp 3.500.000',
    description: 'Surga bawah laut yang menakjubkan',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800',
  },
  {
    id: 6,
    name: 'Bandung',
    location: 'Jawa Barat, Indonesia',
    price: 'Rp 750.000',
    description: 'Kota sejuk dengan wisata kuliner',
    rating: 4.5,
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Gedung_Sate_Bandung_Jawa_Barat.jpg',
  },
  {
    id: 7,
    name: 'Labuan Bajo',
    location: 'Nusa Tenggara Timur, Indonesia',
    price: 'Rp 2.500.000',
    description: 'Wisata alam dan pulau yang indah',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=800',
  },
  {
    id: 8,
    name: 'Malang',
    location: 'Jawa Timur, Indonesia',
    price: 'Rp 850.000',
    description: 'Kota wisata dengan udara sejuk',
    rating: 4.6,
    image: 'https://malang.disway.id/upload/5a8c02607ca1eb6b130d76d5d75ad68a.jpeg',
  },
];

function HomeScreen({ navigation }) {
  const { favorites, addFavorite, removeFavorite } =
    useContext(FavoritesContext);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', padding: 16 }}>
      <Text style={{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
      }}>
        Popular Destinations
      </Text>

      <FlatList
        data={destinations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item: dest }) => {
          const isFavorite = favorites.some(
            (fav) => fav.id === dest.id
          );

          return (
            <View style={{
              backgroundColor: '#f5f5f5',
              marginBottom: 12,
              borderRadius: 8,
              overflow: 'hidden',
              borderLeftWidth: 4,
              borderLeftColor: '#00b894',
            }}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Detail', {
                    destination: dest,
                  })
                }
              >
                <Image
                  source={{ uri: dest.image }}
                  style={{
                    width: '100%',
                    height: 160,
                  }}
                  resizeMode="cover"
                />

                <View style={{ padding: 12 }}>
                  <Text style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: '#333',
                  }}>
                    {dest.name}
                  </Text>

                  <Text style={{
                    fontSize: 12,
                    color: '#666',
                    marginTop: 4,
                  }}>
                    📍 {dest.location}
                  </Text>

                  <Text style={{
                    fontSize: 12,
                    color: '#666',
                    marginTop: 4,
                  }}>
                    {dest.description}
                  </Text>

                  <Text style={{
                    fontSize: 14,
                    color: '#00b894',
                    marginTop: 4,
                    fontWeight: '600',
                  }}>
                    ⭐ {dest.rating}
                  </Text>

                  <Text style={{
                    fontSize: 14,
                    color: '#00b894',
                    marginTop: 4,
                    fontWeight: 'bold',
                  }}>
                    {dest.price}
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  if (isFavorite) {
                    removeFavorite(dest.id);
                  } else {
                    addFavorite(dest);
                  }
                }}
                style={{
                  backgroundColor: isFavorite ? '#d32f2f' : '#00b894',
                  padding: 12,
                  alignItems: 'center',
                }}
              >
                <Text style={{
                  color: '#fff',
                  fontWeight: 'bold',
                }}>
                  {isFavorite
                    ? '❤️ Remove from Favorites'
                    : '♡ Add to Favorites'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

export default HomeScreen;