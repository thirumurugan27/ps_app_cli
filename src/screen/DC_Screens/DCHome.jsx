import { StyleSheet, Text, View, Pressable, Image } from 'react-native';
import React from 'react';
import {
  primaryColor,
  primaryLightColor,
  secondaryDarkColor,
  backgroundColor,
  secondaryColor,

} from '../../theme/color';
import logo from '../../assets/img/attendance.png';
import commonStyles from '../../styles/common';
import { navigate } from '../../navigation/navigationService';

const DCHome = () => {
  return (
    <View style={[commonStyles.page, styles.container,{paddingLeft:20}]}>
      {/* Attendance Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Activities</Text>

        <View style={commonStyles.rowBetween}>
          {/* My Attendance Card */}
          <Pressable
          onPress={()=>{navigate("DiciplineComplaints")}}
           style={styles.card}>
            <View style={styles.iconCircle}>
              <Image source={logo} style={styles.icon} resizeMode="contain" />
            </View>
            <Text style={styles.cardTitle}>Dicipline{'\n'}Complaints</Text>
            <Text style={[styles.exploreText, { color: primaryColor }]}>
              Explore →
            </Text>
          </Pressable>
        </View>
      </View>

    </View>
  );
};

export default DCHome;

const styles = StyleSheet.create({
  container: {
    backgroundColor: backgroundColor || '#f5f5f5',
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 10,
  },

  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
    letterSpacing: 0.3,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 25,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '35%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
    height: 160,
  },

  cardPlaceholder: {
    width: '40%',
  },

  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: primaryColor,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    
  },

  icon: {
    width: 34,
    height: 34,
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 15,
  },

  exploreText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 5,
  },
});
