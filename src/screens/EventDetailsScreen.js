import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const EventDetailsScreen = ({ navigation, route }) => {
  const event = route.params?.event || {
    title: "Live Band at Tootsie's",
    venue: "Tootsie's Orchid Lounge",
    neighborhood: "Broadway",
    time: "Tonight",
    details: "21+ • No cover"
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.eventImage}>
          <Text style={styles.imagePlaceholder}>🎸</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.venue}>
            {event.venue} • {event.neighborhood}
          </Text>
          <Text style={styles.info}>
            {event.time} • {event.details}
          </Text>

          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.btnAdd} activeOpacity={0.8}>
              <Text style={styles.btnAddText}>Add to My Night</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnShare} activeOpacity={0.8}>
              <Text style={styles.btnShareText}>Share</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.description}>
            <Text style={styles.sectionTitle}>About This Event</Text>
            <Text style={styles.descriptionText}>
              Experience authentic Nashville country music at the legendary Tootsie's Orchid Lounge. 
              Live bands perform classic country hits and original songs every night on Broadway.
            </Text>

            <Text style={styles.sectionTitle}>What to Expect</Text>
            <Text style={styles.descriptionText}>• Live country band performances</Text>
            <Text style={styles.descriptionText}>• Full bar with signature cocktails</Text>
            <Text style={styles.descriptionText}>• Standing room and bar seating</Text>
            <Text style={styles.descriptionText}>• Famous purple interior</Text>
          </View>
        </View>
      </ScrollView>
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
  },
  backBtn: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007bff',
  },
  eventImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#151515',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholder: {
    fontSize: 64,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  venue: {
    fontSize: 12,
    color: '#bbbbbb',
    marginBottom: 4,
  },
  info: {
    fontSize: 12,
    color: '#bbbbbb',
    marginBottom: 24,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  btnAdd: {
    flex: 1,
    height: 48,
    backgroundColor: '#007bff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnAddText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  btnShare: {
    flex: 1,
    height: 48,
    backgroundColor: '#0d0d0d',
    borderWidth: 1,
    borderColor: '#bbbbbb',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnShareText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#bbbbbb',
    marginBottom: 8,
  },
});

export default EventDetailsScreen;

