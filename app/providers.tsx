import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

interface Provider {
  id: string;
  name: string;
  address: string;
  distance: string;
  latitude: number;
  longitude: number;
  type: 'Hospital' | 'Clinic';
}

export default function ProvidersScreen() {
  const router = useRouter();
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [providers, setProviders] = useState<Provider[]>([]);

  const fetchProviders = async (latitude: number, longitude: number) => {
    try {
      // Using Overpass API to find hospitals within 10km
      const query = `
        [out:json];
        (
          node["amenity"="hospital"](around:10000,${latitude},${longitude});
          way["amenity"="hospital"](around:10000,${latitude},${longitude});
          relation["amenity"="hospital"](around:10000,${latitude},${longitude});
          node["amenity"="clinic"](around:10000,${latitude},${longitude});
        );
        out center;
      `;
      
      const response = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: query
      });
      
      const data = await response.json();
      
      const mappedProviders: Provider[] = data.elements.map((element: any) => {
        const lat = element.lat || element.center?.lat;
        const lon = element.lon || element.center?.lon;
        
        // Calculate rough distance
        const R = 6371; // Radius of the earth in km
        const dLat = deg2rad(lat - latitude);
        const dLon = deg2rad(lon - longitude);
        const a = 
          Math.sin(dLat/2) * Math.sin(dLat/2) +
          Math.cos(deg2rad(latitude)) * Math.cos(deg2rad(lat)) * 
          Math.sin(dLon/2) * Math.sin(dLon/2); 
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
        const d = R * c; // Distance in km

        return {
          id: element.id.toString(),
          name: element.tags.name || 'Unknown Medical Facility',
          address: element.tags['addr:street'] ? `${element.tags['addr:street']} ${element.tags['addr:housenumber'] || ''}` : 'Address not available',
          distance: `${d.toFixed(1)} km`,
          latitude: lat,
          longitude: lon,
          type: element.tags.amenity === 'hospital' ? 'Hospital' : 'Clinic'
        };
      }).filter((p: Provider) => p.name !== 'Unknown Medical Facility')
        .sort((a: Provider, b: Provider) => parseFloat(a.distance) - parseFloat(b.distance))
        .slice(0, 50); // Limit to 50 closest

      setProviders(mappedProviders);
    } catch (error) {
      console.error('Error fetching providers:', error);
      // Fallback or alert could go here
    }
  };

  const deg2rad = (deg: number) => {
    return deg * (Math.PI/180);
  }

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      
      // Fetch real providers
      await fetchProviders(location.coords.latitude, location.coords.longitude);
      
      setLoading(false);
    })();
  }, []);

  const filteredProviders = providers.filter(provider => 
    provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    provider.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const initialRegion = {
    latitude: location?.coords.latitude || -1.286389,
    longitude: location?.coords.longitude || 36.817223,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Find Providers</Text>
        <View style={{ width: 24 }} /> 
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search hospitals, clinics..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Map */}
      <View style={styles.mapContainer}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#275B62" />
            <Text style={styles.loadingText}>Locating...</Text>
          </View>
        ) : (
          <MapView
            style={styles.map}
            initialRegion={initialRegion}
            showsUserLocation={true}
            provider={PROVIDER_GOOGLE}
          >
            {filteredProviders.map((provider) => (
              <Marker
                key={provider.id}
                coordinate={{ latitude: provider.latitude, longitude: provider.longitude }}
                title={provider.name}
                description={provider.address}
              >
                <View style={styles.markerContainer}>
                  <Ionicons name="medkit" size={20} color="#FFFFFF" />
                </View>
              </Marker>
            ))}
          </MapView>
        )}
      </View>

      {/* Providers List */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Nearest Providers</Text>
        <FlatList
          data={filteredProviders}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {loading ? 'Loading providers...' : `No providers found matching "${searchQuery}"`}
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.providerCard}>
              <View style={styles.providerIcon}>
                <Ionicons 
                  name={item.type === 'Hospital' ? "business" : "medkit"} 
                  size={24} 
                  color="#275B62" 
                />
              </View>
              <View style={styles.providerInfo}>
                <Text style={styles.providerName}>{item.name}</Text>
                <Text style={styles.providerAddress}>{item.address}</Text>
                <Text style={styles.providerDistance}>
                  <Ionicons name="location-sharp" size={12} color="#6B7280" /> {item.distance}
                </Text>
              </View>
              <TouchableOpacity style={styles.callButton}>
                <Ionicons name="call" size={20} color="#275B62" />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: '#111827',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    zIndex: 1,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    color: '#111827',
  },
  mapContainer: {
    height: height * 0.35, // 35% of screen height
    width: '100%',
    overflow: 'hidden',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 12,
    fontFamily: 'Manrope_400Regular',
    color: '#6B7280',
  },
  markerContainer: {
    backgroundColor: '#275B62',
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20, // Overlap map slightly
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  listTitle: {
    fontSize: 18,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: '#111827',
    marginBottom: 16,
  },
  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  providerIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E0F2F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    color: '#111827',
    marginBottom: 4,
  },
  providerAddress: {
    fontSize: 13,
    fontFamily: 'Manrope_400Regular',
    color: '#6B7280',
    marginBottom: 4,
  },
  providerDistance: {
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    color: '#275B62',
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    fontFamily: 'Manrope_400Regular',
    color: '#6B7280',
    textAlign: 'center',
    fontSize: 14,
  },
});
