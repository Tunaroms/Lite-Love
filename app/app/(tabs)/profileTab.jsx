import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Row */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity onPress={()=>router.push('/settings')}>
          <Ionicons name="settings-sharp" size={24} color="#333"/>
        </TouchableOpacity>
      </View>

      {/* Profile Picture with Red Border */}
      <View style={styles.profileImageContainer}>
        <View style={styles.borderCircle}>
          <Image 
            source={require('../../assets/images/Ellipse 59.png')} // Replace with your path
            style={styles.profileImage} 
          />
        </View>
      </View>

      {/* User Info */}
      <View style={styles.infoSection}>
        <Text style={styles.userName}>Eleanor Pena</Text>
        <Text style={styles.userJob}>Photographer</Text>
      </View>

      {/* About Me Section */}
      <View style={styles.aboutSection}>
        <Text style={styles.sectionTitle}>About me</Text>
        <Text style={styles.aboutText} numberOfLines={4}>
          Hi! I'm Eleanor Pena a fun loving adventure looking. It is a long established fact
          that a reader looking at its layout. The point of using <Text style={styles.readMore}>read more..</Text>
        </Text>
      </View>

      {/* Gallery Section */}
      <View style={styles.galleryHeader}>
        <Text style={styles.sectionTitle}>Gallery</Text>
        <TouchableOpacity>
          <Text style={styles.addImageText}>Add Image</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.galleryContainer}>
        <Image source={require('../../assets/images/Rectangle 107.png')} style={styles.galleryImage} />
        <Image source={require('../../assets/images/Rectangle 108.png')} style={styles.galleryImage} />
        <Image source={require('../../assets/images/Rectangle 108.png')} style={styles.galleryImage} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF6' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  iconButton: {
    backgroundColor: '#FF5A5F',
    padding: 8,
    borderRadius: 12,
    height:24,
    width:24
  },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1B263B' },
  profileImageContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  borderCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: '#FF5A5F',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  infoSection: {
    alignItems: 'center',
    marginTop: 15,
  },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#1B263B' },
  userJob: { fontSize: 16, color: '#415A77', marginTop: 5 },
  aboutSection: {
    paddingHorizontal: 25,
    marginTop: 30,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1B263B', marginBottom: 10 },
  aboutText: { fontSize: 14, color: '#778DA9', lineHeight: 22 },
  readMore: { color: '#1B263B', fontWeight: 'bold' },
  galleryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    marginTop: 30,
  },
  addImageText: { color: '#FF5A5F', fontWeight: 'bold' },
  galleryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 100, // Space for tab bar
  },
  galleryImage: {
    width: '31%',
    height: 150,
    borderRadius: 15,
  },
});