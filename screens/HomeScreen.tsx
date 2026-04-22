import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  Platform,
} from 'react-native';

const HomeScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Alert handlers for buttons
  const handleExplore = () => {
    if (searchQuery.trim()) {
      Alert.alert(
        'Explore Destination',
        `Searching for destinations like "${searchQuery}"...`,
        [
          { text: 'Cancel', onPress: () => {} },
          { text: 'Search', onPress: () => console.log('Searching:', searchQuery) },
        ]
      );
    } else {
      Alert.alert('Search Required', 'Please enter a destination name');
    }
  };

  const handleBook = () => {
    Alert.alert(
      'Book Now',
      'You are about to book a tour to this amazing destination!',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => console.log('Booking...') },
      ]
    );
  };

  const handleViewReviews = () => {
    Alert.alert(
      'Customer Reviews',
      'Average rating: 4.8/5.0\n\n✓ 2,450 verified reviews\n✓ 95% customer satisfaction',
      [{ text: 'Close', onPress: () => {} }]
    );
  };

  const attractions = [
    { id: '1', name: 'Siargao Island', icon: '🏝️' },
    { id: '2', name: 'Hinatuan Enchanted River', icon: '💧' },
    { id: '3', name: 'Twin Lakes', icon: '🌊' },
    { id: '4', name: 'Sohoton Caves', icon: '⛰️' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Travel & Explore</Text>
          <Text style={styles.headerSubtitle}>Discover Surigao del Norte</Text>
        </View>

        {/* HERO SECTION */}
        <View style={styles.heroSection}>
          <Text style={styles.heroText}>✨</Text>
          <Text style={styles.heroDestination}>Surigao Paraiso</Text>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search destinations, hotels..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* DESTINATION DESCRIPTION */}
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>About This Destination</Text>
          <Text style={styles.descriptionText}>
            Discover Surigao Paraiso - a tropical paradise featuring enchanted rivers, pristine beaches,
            limestone caves, and stunning island landscapes. Your ultimate Philippine adventure awaits!
          </Text>
        </View>

        {/* RATING & REVIEWS */}
        <View style={styles.ratingSection}>
          <View style={styles.ratingRow}>
            <Text style={styles.ratingText}>⭐ 4.8/5.0 Rating</Text>
            <TouchableOpacity
              style={styles.reviewButton}
              onPress={handleViewReviews}
            >
              <Text style={styles.reviewButtonText}>View Reviews</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* POPULAR ATTRACTIONS */}
        <View style={styles.attractionsSection}>
          <Text style={styles.sectionTitle}>Popular Attractions</Text>
          <View style={styles.attractionsList}>
            {attractions.map((attraction) => (
              <View key={attraction.id} style={styles.attractionItem}>
                <Text style={styles.attractionIcon}>{attraction.icon}</Text>
                <Text style={styles.attractionName}>{attraction.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ACTION BUTTONS */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.exploreButton]}
            onPress={handleExplore}
          >
            <Text style={styles.exploreButtonText}>🔍 Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.bookButton]}
            onPress={handleBook}
          >
            <Text style={styles.bookButtonText}>✓ Book Now</Text>
          </TouchableOpacity>
        </View>

        {/* ADDITIONAL INFO */}
        <View style={styles.infoSection}>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>📅</Text>
            <View>
              <Text style={styles.infoLabel}>Best Time</Text>
              <Text style={styles.infoValue}>March - May, October - November</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>💰</Text>
            <View>
              <Text style={styles.infoLabel}>Price Range</Text>
              <Text style={styles.infoValue}>₱15,000 - ₱40,000</Text>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>✈️</Text>
            <View>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>3 - 7 Days</Text>
            </View>
          </View>
        </View>

        {/* FOOTER SPACING */}
        <View style={styles.footerSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // CONTAINER & LAYOUT
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 20,
  },

  // HEADER SECTION
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#0a7ea4',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8F4F8',
  },

  // HERO SECTION
  heroSection: {
    backgroundColor: '#FF6B6B',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 20,
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  heroText: {
    fontSize: 72,
    marginBottom: 12,
  },
  heroDestination: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  // SEARCH SECTION
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
  },

  // DESCRIPTION SECTION
  descriptionSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
    letterSpacing: 0.3,
  },

  // RATING SECTION
  ratingSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#F9F9F9',
    marginHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  reviewButton: {
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  reviewButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },

  // ATTRACTIONS SECTION
  attractionsSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  attractionsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  attractionItem: {
    width: '48%',
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#0a7ea4',
  },
  attractionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  attractionName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },

  // BUTTONS CONTAINER
  buttonsContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 12,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  exploreButton: {
    backgroundColor: '#4CAF50',
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  bookButton: {
    backgroundColor: '#FF6B6B',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // INFO SECTION
  infoSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },

  // FOOTER
  footerSpacing: {
    height: 20,
  },
});

export default HomeScreen;
