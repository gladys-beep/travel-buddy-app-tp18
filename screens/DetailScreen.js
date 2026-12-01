
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
} from 'react-native';

// Detail Screen
function DetailScreen({ route }) {
  const { destination } = route.params;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View>
        <Image
          source={{ uri: destination.image }}
          style={{
            width: '100%',
            height: 250,
          }}
          resizeMode="cover"
        />

        <View style={{ padding: 16 }}>
          <Text style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: '#00b894',
            marginBottom: 8,
          }}>
            📍 {destination.name}
          </Text>

          <Text style={{
            fontSize: 14,
            color: '#666',
            marginBottom: 16,
          }}>
            {destination.location}
          </Text>

          <View style={{
            backgroundColor: '#f5f5f5',
            padding: 16,
            borderRadius: 8,
            marginBottom: 16,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 8,
            }}>
              Description
            </Text>

            <Text style={{
              fontSize: 14,
              color: '#333',
              lineHeight: 20,
            }}>
              {destination.description}
            </Text>
          </View>

          <View style={{
            backgroundColor: '#fff9e6',
            padding: 12,
            borderRadius: 8,
            marginBottom: 16,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: '#f39c12',
            }}>
              Rating: {destination.rating} ⭐
            </Text>
          </View>

          <View style={{
            backgroundColor: '#e8f8f5',
            padding: 16,
            borderRadius: 8,
          }}>
            <Text style={{
              fontSize: 14,
              color: '#666',
            }}>
              Estimated Price
            </Text>

            <Text style={{
              fontSize: 22,
              fontWeight: 'bold',
              color: '#00b894',
              marginTop: 5,
            }}>
              {destination.price}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default DetailScreen;
