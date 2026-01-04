import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MapViewScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Map</Text>
      </View>
      
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapEmoji}>🗺️</Text>
          <Text style={styles.mapText}>Map view coming soon</Text>
          <Text style={styles.mapHint}>
            This will show all events on an interactive map
          </Text>
        </View>
      </View>

      <View style={styles.navBar}>
        <TouchableOpacity 
          style={styles.navBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.navBtnText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navBtn}
          onPress={() => navigation.navigate('TodayFeed')}
        >
          <Text style={styles.navBtnText}>Today</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navBtn}
          onPress={() => navigation.navigate('MapView')}
        >
          <Text style={[styles.navBtnText, styles.navBtnActive]}>Map</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navBtn}
          onPress={() => navigation.navigate('Vibes')}
        >
          <Text style={styles.navBtnText}>Vibes</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  mapContainer: {
    flex: 1,
    padding: 16,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#151515',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  mapText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#bbbbbb',
    marginBottom: 8,
  },
  mapHint: {
    fontSize: 12,
    color: '#bbbbbb',
    textAlign: 'center',
    maxWidth: 200,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#151515',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  navBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#bbbbbb',
  },
  navBtnActive: {
    color: '#007bff',
  },
});

export default MapViewScreen;

