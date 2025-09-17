import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
  Alert,
} from 'react-native';
import { primaryColor, backgroundColor } from '../../theme/color';
import Svg, { Path } from 'react-native-svg';
import { goBack } from '../../navigation/navigationService';
const userimage = require('../../assets/img/userimage.png');

const formatTime = timeString => {
  if (!timeString) return 'N/A';
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

const EditIcon = () => (
  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <Path
      d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13"
      stroke="#666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M18.5 2.50023C18.8978 2.1024 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.1024 21.5 2.50023C21.8978 2.89805 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.1024 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z"
      stroke="#666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const CheckIcon = () => (
  <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 6L9 17L4 12"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ComplaintDetailsScreen = ({ route, navigation }) => {

  const { complaintData } = route?.params || {};
  const [isResolving, setIsResolving] = useState(false);

  // Handle case where no complaint data is provided
  if (!complaintData) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor }]}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No complaint data available</Text>
          <TouchableOpacity
            style={styles.backToListButton}
            onPress={() => goBack()}
          >
            <Text style={styles.backToListButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleEdit = () => {
    Alert.alert('Edit Complaint', 'Do you want to edit this complaint?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Edit',
        onPress: () => {
          // Navigate to edit screen
          console.log('Navigating to edit screen');
          // navigation.navigate('EditComplaint', { complaintData });
        },
      },
    ]);
  };

  const handleResolve = () => {
    Alert.alert(
      'Resolve Complaint',
      'Are you sure you want to mark this complaint as resolved?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Resolve',
          style: 'destructive',
          onPress: () => {
            setIsResolving(true);
            // Simulate API call
            setTimeout(() => {
              setIsResolving(false);
              Alert.alert(
                'Success',
                'Complaint has been resolved successfully!',
              );
              // Navigate back or update status
              goBack();
            }, 1500);
          },
        },
      ],
    );
  };

  const getStatusColor = status => {
    switch (status?.toLowerCase()) {
      case 'resolved':
        return '#10B981';
      case 'in-progress':
        return '#F59E0B';
      case 'pending':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      {/* Content */}
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.contentContainer}>
          {/* User Profile Section - Now styled as a card */}
          <View style={styles.profileSection}>
            <View style={styles.profileHeader}>
              <Image source={userimage} style={styles.userImage} />
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>
                  {complaintData.name || 'Unknown User'}
                </Text>
                <Text style={styles.profileRoll}>
                  Roll No: {complaintData.rollno || 'N/A'}
                </Text>
                {complaintData.status && (
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(complaintData.status) },
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {complaintData.status.toUpperCase()}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>

          {/* Details Section */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>Complaint Information</Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date Submitted</Text>
              <Text style={styles.detailValue}>
                {complaintData.date}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>
                {formatTime(complaintData.time)}
              </Text>
            </View>

            {complaintData.category && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{complaintData.category}</Text>
              </View>
            )}

            {complaintData.priority && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Priority</Text>
                <Text
                  style={[
                    styles.detailValue,
                    {
                      color:
                        complaintData.priority === 'High'
                          ? '#EF4444'
                          : complaintData.priority === 'Medium'
                          ? '#F59E0B'
                          : '#10B981',
                    },
                  ]}
                >
                  {complaintData.priority}
                </Text>
              </View>
            )}

            <View style={styles.complaintSection}>
              <Text style={styles.complaintTitle}>Complaint Description</Text>
              <View style={styles.complaintBox}>
                <Text style={styles.complaintText}>
                  {complaintData.complaint || 'No description provided.'}
                </Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={handleEdit}
              activeOpacity={0.8}
            >
              <EditIcon />
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.actionButton,
                styles.resolveButton,
                { backgroundColor: primaryColor || '#007AFF' },
                isResolving && styles.disabledButton,
              ]}
              onPress={handleResolve}
              activeOpacity={0.8}
              disabled={isResolving}
            >
              <CheckIcon />
              <Text style={styles.resolveButtonText}>
                {isResolving ? 'Resolving...' : 'Mark as Resolved'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
    borderRadius: 20,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#1a1a1a',
  },
  placeholder: {
    width: 40,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  contentContainer: {
    padding: 20,
  },
  // Updated profile section to match card styling
  profileSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
    // backgroundColor: '#f5f5f5',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  profileRoll: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  detailsSection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f8f8',
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666',
    flex: 1,
  },
  detailValue: {
    fontSize: 16,
    color: '#1a1a1a',
    flex: 1,
    textAlign: 'right',
    fontWeight: '600',
  },
  complaintSection: {
    borderBottomWidth: 0,
    paddingTop: 20,
  },
  complaintTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  complaintBox: {
    borderWidth: 1,
    borderColor: '#e8e8e8',
    borderRadius: 12,
    padding: 20,
    backgroundColor: '#fafafa',
    minHeight: 120,
  },
  complaintText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  actionSection: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 8,
  },
  editButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e8e8e8',
  },
  editButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  resolveButton: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  resolveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.6,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  backToListButton: {
    backgroundColor: primaryColor || '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backToListButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ComplaintDetailsScreen;
