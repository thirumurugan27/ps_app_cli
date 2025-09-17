import React, { useState, useMemo, useLayoutEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import DateTimePicker from '@react-native-community/datetimepicker';
import { navigate } from '../../navigation/navigationService';
import {
  primaryColor,
  primaryLightColor,
  secondaryColor,
  secondaryDarkColor,
  backgroundColor,
} from '../../theme/color';
import commonStyles from '../../styles/common';

const emptybg = require('../../assets/img/notificationBG.png');
const DisciplineComplaints = () => {
  // Theme colors
  const grayBorder = '#d1d5db';

  // Icon Components - Reusable SVG icons
  const SearchIcon = ({ color = '#999', size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
        fill={color}
      />
    </Svg>
  );

  const ClearIcon = ({ color = 'grey', size = 18 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
        fill={color}
      />
    </Svg>
  );

  const CalendarIcon = ({ color = primaryColor, size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"
        fill={color}
      />
    </Svg>
  );

  const PlusIcon = ({ color = '#fff', size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill={color} />
    </Svg>
  );

  // State Management
  const [disciplineActivities, setDisciplineActivities] = useState([
    {
      id: 1,
      rollno: '7376242AL210',
      name: 'Alice Johnson',
      date: '2025-09-10',
      time: '10:30',
      complaint:
        'Late to class lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt',
    },

    {
      id: 2,
      rollno: '7376242AL211',
      name: 'Bob Smith',
      date: '2025-09-10',
      time: '14:15',
      complaint: 'Improper uniform',
    },
    {
      id: 3,
      rollno: '7376242AL212',
      name: 'Charlie Brown',
      date: '2025-09-09',
      time: '09:45',
      complaint: 'Disturbing class',
    },
    {
      id: 4,
      rollno: '7376242AL213',
      name: 'Diana Prince',
      date: '2025-09-09',
      time: '15:30',
      complaint:
        'Mobile phone usage during lecture and not paying attention to the teacher',
    },
    {
      id: 5,
      rollno: '7376242AL210',
      name: 'Alice Johnson',
      date: '2025-09-15',
      time: '10:30',
      complaint:
        'Late to class lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt',
    },
    {
      id: 6,
      rollno: '7376242AL210',
      name: 'Alice Johnson',
      date: '2025-09-12',
      time: '10:30',
      complaint:
        'Late to class lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt',
    },
  ]);
 
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);

  // Utility Functions

  /**
   * Formats date to YYYY-MM-DD format
   * @param {Date} date - Date object
   * @returns {string} - Formatted date string
   */
  const formatDateToString = date => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  /**
   * Formats date for display
   * @param {Date} date - Date object
   * @returns {string} - Formatted date string for display
   */
  const formatDateForDisplay = date => {
    if (!date) return '';
    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  /**
   * Truncates complaint text to specified length
   * @param {string} text - The text to truncate
   * @param {number} maxLength - Maximum length before truncation
   * @returns {string} - Truncated text with ellipsis if needed
   */
  const truncateComplaint = (text, maxLength = 35) => {
    // Fix: Check if text exists and has length property
    if (!text || typeof text !== 'string') {
      return '';
    }

    if (text.length <= maxLength) {
      return text;
    }
    return text.substring(0, maxLength) + '...';
  };

  /**
   * Formats time string to 12-hour format
   * @param {string} timeString - Time in HH:MM format
   * @returns {string} - Formatted time with AM/PM
   */
  const formatTime = timeString => {
    if (!timeString) return '';

    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  // Data Processing - Group and filter activities
  const groupedActivities = useMemo(() => {
    // Filter activities based on search query and selected date
    const filteredActivities = disciplineActivities.filter(activity => {
      // Text search filter
      const matchesSearch =
        activity.rollno?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.complaint?.toLowerCase().includes(searchQuery.toLowerCase());

      // Date filter
      const matchesDate =
        !selectedDate || activity.date === formatDateToString(selectedDate);

      return matchesSearch && matchesDate;
    });

    // Group activities by date
    const groupedByDate = filteredActivities.reduce((groups, activity) => {
      const date = activity.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(activity);
      return groups;
    }, {});

    // Sort activities within each date group by time
    Object.keys(groupedByDate).forEach(date => {
      groupedByDate[date].sort((a, b) => {
        const timeA = new Date(`1970-01-01 ${a.time}:00`);
        const timeB = new Date(`1970-01-01 ${b.time}:00`);
        return timeA - timeB;
      });
    });

    // Return sorted date groups (newest first)
    return Object.keys(groupedByDate)
      .sort((a, b) => new Date(b) - new Date(a))
      .map(date => ({
        date,
        activities: groupedByDate[date],
      }));
  }, [disciplineActivities, searchQuery, selectedDate]);

  // Event Handlers

  /**
   * Handles adding new discipline activity
   * @param {Object} newActivity - New activity data
   */
  const handleAddActivity = newActivity => {
    navigate('AddDisciplineActivity');
    setDisciplineActivities([newActivity, ...disciplineActivities]);
    setAddModalVisible(false);
    Alert.alert('Success', 'Discipline activity added successfully');
  };

  /**
   * Handles complaint card press to navigate to view screen
   * @param {Object} complaint - Complaint data
   */
  const handleComplaintPress = complaint => {
    navigate('ComplaintDetails', { complaintData: complaint });
  };

  /**
   * Clears the search query
   */
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  /**
   * Handles date picker change
   */
  const onDateChange = (event, date) => {
    setShowDatePicker(false);
    if (event.type === 'set' && date) {
      setSelectedDate(date);
    }
  };

  /**
   * Clears the selected date filter
   */
  const handleClearDate = () => {
    setSelectedDate(null);
  };

  /**
   * Opens the date picker
   */
  const handleDatePress = () => {
    setShowDatePicker(true);
  };

  // Render Components

  /**
   * Date Filter Component - Allows selecting a specific date
   */
  const DateFilter = () => (
    <View style={styles.dateFilterContainer}>
      <TouchableOpacity
        style={[
          styles.dateButton,
          {
            borderColor: selectedDate ? primaryColor : grayBorder,
            backgroundColor: selectedDate ? primaryLightColor : '#fff',
          },
        ]}
        onPress={handleDatePress}
      >
        <CalendarIcon />
        <Text
          style={[
            styles.dateButtonText,
            { color: selectedDate ? primaryColor : '#666' },
          ]}
        >
          {selectedDate ? formatDateForDisplay(selectedDate) : 'Select Date'}
        </Text>
        {selectedDate && (
          <TouchableOpacity
            onPress={handleClearDate}
            style={styles.clearDateButton}
          >
            <ClearIcon size={16} />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </View>
  );

  /**
   * Search Bar Component - Allows filtering of complaints
   */
  const SearchBar = () => (
    <View style={styles.searchSection}>
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { borderColor: grayBorder }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, roll no, or complaint..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={handleClearSearch}>
              <ClearIcon />
            </TouchableOpacity>
          ) : (
            <SearchIcon />
          )}
        </View>
        <DateFilter />
      </View>
    </View>
  );

  /**
   * Activity Card Component - Displays individual complaint
   */
  const ActivityCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleComplaintPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <Text style={[styles.rollNo, { color: primaryColor }]}>
          {item.rollno}
        </Text>
        <Text style={[styles.time, { color: primaryColor }]}>
          {formatTime(item.time)}
        </Text>
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.complaint}>{truncateComplaint(item.complaint)}</Text>
    </TouchableOpacity>
  );

  /**
   * Date Group Component - Groups activities by date
   */
  const DateGroup = ({ item }) => (
    <View style={styles.dateGroup}>
      <View style={[styles.dateHeader, { backgroundColor: secondaryColor }]}>
        <Text style={[styles.dateText, { color: primaryColor }]}>
          {item.date}
        </Text>
        <Text style={styles.activityCount}>
          {item.activities.length} complaint
          {item.activities.length !== 1 ? 's' : ''}
        </Text>
      </View>
      <FlatList
        data={item.activities}
        renderItem={({ item }) => <ActivityCard item={item} />}
        keyExtractor={activity => activity.id.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  /**
   * Empty State Component - Shown when no complaints exist
   */
  const EmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <Image
        source={emptybg}
        style={styles.emptyStateImage}
        resizeMode="contain"
      />
      <Text style={styles.emptyStateText}>No Discipline Complaints</Text>
    </View>
  );

  /**
   * No Results Component - Shown when search yields no results
   */
  const NoResults = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {selectedDate
          ? `No discipline complaints found for ${formatDateForDisplay(
              selectedDate,
            )}${searchQuery ? ` matching "${searchQuery}"` : ''}`
          : `No discipline complaints found for "${searchQuery}"`}
      </Text>
    </View>
  );

  /**
   * Floating Add Button Component - Allows adding new complaints
   */
  const FloatingAddButton = () => (
    <TouchableOpacity
      style={[styles.floatingButton, { backgroundColor: primaryColor }]}
      onPress={() => navigate('AddDisciplineActivity')}
    >
      <PlusIcon />
    </TouchableOpacity>
  );

  // Main Render
  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Search Bar with Date Filter - Only show if there are complaints */}
      {disciplineActivities.length > 0 && <SearchBar />}

      {/* Date Picker Modal */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate || new Date()}
          mode="date"
          display="default"
          onChange={onDateChange}
          maximumDate={new Date()}
        />
      )}

      {/* Main Content */}
      {disciplineActivities.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={groupedActivities}
          renderItem={({ item }) => <DateGroup item={item} />}
          keyExtractor={item => item.date}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<NoResults />}
        />
      )}

      {/* Floating Add Button */}
      <FloatingAddButton />
    </View>
  );
};

export default DisciplineComplaints;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 24,
  },
  // Search Section Styles
  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  // Date Filter Styles
  dateFilterContainer: {
    minWidth: 120,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 16,
    gap: 6,
  },
  dateButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  clearDateButton: {
    marginLeft: 4,
  },
  // List Styles
  listContainer: {
    padding: 16,
    paddingTop: 8,
  },
  // Date Group Styles
  dateGroup: {
    marginBottom: 20,
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  dateText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  activityCount: {
    fontSize: 14,
    color: '#666',
  },
  // Card Styles
  card: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    backgroundColor: '#fff',
    borderColor: '#d1d5db',
    // Shadow for better visual separation
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rollNo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  time: {
    fontSize: 14,
    fontWeight: '600',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  complaint: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
  // Empty State Styles
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  emptyStateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyStateImage: {
    width: '100%',
    height: 250,
    marginBottom: 20,
  },
  emptyStateText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  // Floating Button Styles
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});