import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const VibesScreen = ({ navigation }) => {
  const vibes = [
    { id: 1, emoji: "🎸", label: "Live Music" },
    { id: 2, emoji: "🍸", label: "Rooftop & Lounge" },
    { id: 3, emoji: "🕺", label: "Party Mode" },
    { id: 4, emoji: "🥂", label: "Date Night" },
    { id: 5, emoji: "🧡", label: "Bachelorette" },
    { id: 6, emoji: "🍔", label: "Foodie" }
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Choose Your Vibe</Text>
      </View>
      
      <ScrollView 
        style={styles.vibesContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.vibesGrid}>
          {vibes.map((vibe) => (
            <TouchableOpacity
              key={vibe.id}
              style={styles.vibeCard}
              onPress={() => navigation.navigate('TodayFeed')}
              activeOpacity={0.8}
            >
              <Text style={styles.vibeEmoji}>{vibe.emoji}</Text>
              <Text style={styles.vibeLabel}>{vibe.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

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
          <Text style={styles.navBtnText}>Map</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navBtn}
          onPress={() => navigation.navigate('Vibes')}
        >
          <Text style={[styles.navBtnText, styles.navBtnActive]}>Vibes</Text>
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
  vibesContainer: {
    flex: 1,
  },
  vibesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 16,
  },
  vibeCard: {
    width: '47%',
    height: 110,
    backgroundColor: '#151515',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'center',
  },
  vibeEmoji: {
    fontSize: 26,
    marginBottom: 12,
  },
  vibeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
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

export default VibesScreen;

