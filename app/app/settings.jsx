import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons'; // Ensure you have expo-icons

const SettingItem = ({ icon, title, subtitle, color }) => (
  <TouchableOpacity style={styles.itemContainer}>
    <View style={[styles.iconContainer, { backgroundColor: color }]}>
      <Ionicons name={icon} size={22} color="white" />
    </View>
    <View style={styles.textContainer}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemSubtitle}>{subtitle}</Text>
    </View>
    <MaterialIcons name="chevron-right" size={24} color="#C4C4C4" />
  </TouchableOpacity>
);

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={()=>router.back()} style={styles.backButton}>
           <Image 
          source={require('../assets/images/Left2.png')} style={{width:24, height:24, color:'white'}}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Setting</Text>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <Image 
          source={require('../assets/images/Ellipse 59.png')} // Update path
          style={styles.avatar} 
        />
        <View>
          <Text style={styles.userName}>Eleanor Pena</Text>
          <Text style={styles.userEmail}>eleanorpena934@gmail.com</Text>
        </View>
      </View>

      {/* Account Section */}
      <Text style={styles.sectionHeader}>ACCOUNT</Text>
      <View style={styles.sectionBox}>
        <SettingItem 
          icon="person-outline" 
          title="Personal Information" 
          subtitle="Name, username & Date of birth" 
          color="#EB5757" 
        />
        <SettingItem 
          icon="card-outline" 
          title="Payment & Subscription" 
          subtitle="Your account payment" 
          color="#F2994A" 
        />
        <SettingItem 
          icon="notifications-outline" 
          title="Notification Setting" 
          subtitle="My album, moment and notification" 
          color="#EE6083" 
        />
        <SettingItem 
          icon="person-add-outline" 
          title="Account Preferences" 
          subtitle="Log in method of your account" 
          color="#D178A7" 
        />
      </View>

      {/* App Setting Section */}
      <Text style={styles.sectionHeader}>APP SETTING</Text>
      <View style={styles.sectionBox}>
        <SettingItem 
          icon="help-circle-outline" 
          title="Help center" 
          subtitle="Learn how heart works" 
          color="#C58DBA" 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF6' }, // Light cream background from image
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#FF5A5F', // Matching the red button style
    borderRadius: 12,
    padding: 8,
  },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginRight: 40 },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  userName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  userEmail: { fontSize: 14, color: '#666' },
  sectionHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3A506B',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  sectionBox: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    borderRadius: 15,
    paddingVertical: 5,
    marginBottom: 25,
    // Soft shadow
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: { flex: 1 },
  itemTitle: { fontSize: 16, fontWeight: '600', color: '#1B263B' },
  itemSubtitle: { fontSize: 12, color: '#8D99AE', marginTop: 2 },
});