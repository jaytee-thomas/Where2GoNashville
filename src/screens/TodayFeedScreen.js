import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TodayFeedScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('now');

  const events = [
    {
      id: 1,
      title: "Live Band at Tootsie's",
      venue: "Tootsie's Orchid Lounge",
      neighborhood: "Broadway",
      time: "9pm – 1am",
      details: "21+ • No cover"
    },
    {
      id: 2,
      title: "Rooftop DJ Night",
      venue: "The Gulch Roof",
      neighborhood: "Gulch",
      time: "8pm – 12am",
      details: "$10 • 21+"
    }
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tonight in Nashville</Text>
      </View>
      
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setActiveTab('now')}>
          <Text style={[styles.tab, activeTab === 'now' && styles.activeTab]}>
            Now
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('tonight')}>
          <Text style={[styles.tab, activeTab === 'tonight' && styles.activeTab]}>
            Tonight
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('weekend')}>
          <Text style={[styles.tab, activeTab === 'weekend' && styles.activeTab]}>
            This Weekend
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
        {events.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.eventCard}
            onPress={() => navigation.navigate('EventDetails', { event })}
            activeOpacity={0.8}
          >
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventVenue}>
              {event.venue} • {event.neighborhood}
            </Text>
            <Text style={styles.eventDetails}>
              {event.time} • {event.details}
            </Text>
          </TouchableOpacity>
        ))}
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
          <Text style={[styles.navBtnText, styles.navBtnActive]}>Today</Text>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  tabs: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  tab: {
    fontSize: 14,
    color: '#bbbbbb',
    paddingBottom: 8,
  },
  activeTab: {
    color: '#ffffff',
    fontWeight: '600',
    borderBottomWidth: 2,
    borderBottomColor: '#007bff',
  },
  eventsList: {
    flex: 1,
    padding: 16,
  },
  eventCard: {
    backgroundColor: '#151515',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  eventVenue: {
    fontSize: 12,
    color: '#bbbbbb',
    marginBottom: 4,
  },
  eventDetails: {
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

export default TodayFeedScreen;

