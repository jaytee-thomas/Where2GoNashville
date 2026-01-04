import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Where2GoNashville</Text>
        <Text style={styles.subtitle}>Discover Nashville's best events</Text>
      </View>
      
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={[styles.actionCard, styles.primaryCard]}
            onPress={() => navigation.navigate('TodayFeed')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionEmoji}>📅</Text>
            <Text style={styles.actionLabel}>Today's Events</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('MapView')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionEmoji}>🗺️</Text>
            <Text style={styles.actionLabel}>Map View</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Vibes')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionEmoji}>🎭</Text>
            <Text style={styles.actionLabel}>Find Your Vibe</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>Featured Tonight</Text>
          <TouchableOpacity 
            style={styles.featuredCard}
            onPress={() => navigation.navigate('EventDetails', {
              event: {
                title: "Live Band at Tootsie's",
                venue: "Tootsie's Orchid Lounge",
                neighborhood: "Broadway",
                time: "9pm – 1am",
                details: "21+ • No cover"
              }
            })}
            activeOpacity={0.8}
          >
            <Text style={styles.featuredEmoji}>🎸</Text>
            <View style={styles.featuredInfo}>
              <Text style={styles.featuredTitle}>Live Band at Tootsie's</Text>
              <Text style={styles.featuredVenue}>Tootsie's Orchid Lounge</Text>
              <Text style={styles.featuredTime}>9pm – 1am • Broadway</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.navBar}>
        <TouchableOpacity 
          style={styles.navBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={[styles.navBtnText, styles.navBtnActive]}>Home</Text>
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
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#bbbbbb',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  actionCard: {
    width: '47%',
    height: 120,
    backgroundColor: '#151515',
    borderRadius: 16,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryCard: {
    width: '100%',
    backgroundColor: '#007bff',
  },
  actionEmoji: {
    fontSize: 32,
    marginBottom: 12,
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  featuredSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
  },
  featuredCard: {
    backgroundColor: '#151515',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    gap: 16,
  },
  featuredEmoji: {
    fontSize: 48,
  },
  featuredInfo: {
    flex: 1,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  featuredVenue: {
    fontSize: 12,
    color: '#bbbbbb',
    marginBottom: 4,
  },
  featuredTime: {
    fontSize: 12,
    color: '#bbbbbb',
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
    paddingHorizontal: 12,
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

export default HomeScreen;

