import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { primaryColor, secondaryColor,secondaryDarkColor,primaryLightColor,backgroundColor } from '../../theme/color';

const AddDisciplineActivityScreen = ({ navigation, route }) => {
  // Extract onAddActivity callback from route params
  const { onAddActivity } = route.params || {};

  // Theme Colors
  const colors = {
    primary: primaryColor || '#3B82F6',
    primaryLight: secondaryColor || '#EFF6FF',
    gray100: '#F3F4F6',
    gray200: '#E5E7EB',
    gray300: '#D1D5DB',
    gray400: '#9CA3AF',
    gray500: '#6B7280',
    gray600: '#4B5563',
    gray700: '#374151',
    gray800: '#1F2937',
    gray900: '#111827',
    white: '#FFFFFF',
    red500: '#EF4444',
    green500: '#10B981',
  };

  // Sample student data - replace with actual data source
  const STUDENT_DATA = [
    { rollno: '7376242AL210', name: 'Alice Johnson' },
    { rollno: '7376242AL211', name: 'Bob Smith' },
    { rollno: '7376242AL212', name: 'Charlie Brown' },
    { rollno: '7376242AL213', name: 'Diana Prince' },
    { rollno: '7376242AL214', name: 'Emma Watson' },
    { rollno: '7376242AL215', name: 'Frank Miller' },
    { rollno: '7376242AL216', name: 'Grace Lee' },
    { rollno: '7376242AL217', name: 'Henry Ford' },
  ];

  // Form State Management
  const [formData, setFormData] = useState({
    selectedStudent: null,
    description: '',
    selectedDate: '',
    selectedTime: '',
  });

  // UI State Management
  const [uiState, setUIState] = useState({
    dropdownVisible: false,
    studentSearchText: '',
    isDatePickerVisible: false,
    isTimePickerVisible: false,
    isSubmitting: false,
  });

  // Initialize form with current date and time
  useEffect(() => {
    const now = new Date();
    const currentDate = now.toISOString().split('T')[0];
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;

    setFormData(prev => ({
      ...prev,
      selectedDate: currentDate,
      selectedTime: currentTime,
    }));
  }, []);

  // Filter students based on search text
  const filteredStudents = STUDENT_DATA.filter(
    student =>
      student.rollno
        .toLowerCase()
        .includes(uiState.studentSearchText.toLowerCase()) ||
      student.name
        .toLowerCase()
        .includes(uiState.studentSearchText.toLowerCase()),
  );

  // Utility Functions
  const formatDate = dateString => {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
  };

  const formatTime = timeString => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const isFormValid = () => {
    return (
      formData.selectedStudent &&
      formData.description.trim() &&
      formData.selectedDate &&
      formData.selectedTime
    );
  };

  // Event Handlers
  const handleStudentSelect = student => {
    setFormData(prev => ({ ...prev, selectedStudent: student }));
    setUIState(prev => ({
      ...prev,
      dropdownVisible: false,
      studentSearchText: '',
    }));
  };

  const handleDateConfirm = date => {
    setFormData(prev => ({
      ...prev,
      selectedDate: date.toISOString().split('T')[0],
    }));
    setUIState(prev => ({ ...prev, isDatePickerVisible: false }));
  };

  const handleTimeConfirm = time => {
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    setFormData(prev => ({ ...prev, selectedTime: `${hours}:${minutes}` }));
    setUIState(prev => ({ ...prev, isTimePickerVisible: false }));
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    setUIState(prev => ({ ...prev, isSubmitting: true }));

    try {
      const newActivity = {
        id: Date.now(),
        rollno: formData.selectedStudent.rollno,
        name: formData.selectedStudent.name,
        date: formData.selectedDate,
        time: formData.selectedTime,
        description: formData.description.trim(),
        createdAt: new Date().toISOString(),
      };

      // Call the callback function if provided
      if (onAddActivity) {
        await onAddActivity(newActivity);
      }

      Alert.alert(
        'Success',
        'Discipline complaint has been added successfully!',
        [{ text: 'OK', onPress: () => navigation.goBack() }],
      );
    } catch (error) {
      Alert.alert(
        'Error',
        'Failed to add discipline complaint. Please try again.',
      );
    } finally {
      setUIState(prev => ({ ...prev, isSubmitting: false }));
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Discard Changes',
      'Are you sure you want to discard your changes?',
      [
        { text: 'Stay', style: 'cancel' },
        {
          text: 'Discard',
          style: 'destructive',
          onPress: () => navigation.goBack(),
        },
      ],
    );
  };

  // Icon Components
  const SearchIcon = ({ color = colors.gray400, size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
        fill={color}
      />
    </Svg>
  );

  const ChevronDownIcon = ({ color = colors.gray400, size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"
        fill={color}
      />
    </Svg>
  );

  const ChevronUpIcon = ({ color = colors.gray400, size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14l-6-6z"
        fill={color}
      />
    </Svg>
  );

  const CalendarIcon = ({ color = colors.gray400, size = 20 }) => (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"
            fill={color}
          />
        </Svg>
  );

  const ClockIcon = ({ color = colors.gray400, size = 20 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6l4.25 2.55.75-1.23L14 12V7h-3z"
        fill={color}
      />
    </Svg>
  );

  const ArrowLeftIcon = ({ color = colors.gray700, size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"
        fill={color}
      />
    </Svg>
  );

  return (
    <View
      style={[styles.container, { backgroundColor: colors.gray50 }]}
    >
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Form Card */}
          <View style={[styles.formCard, { backgroundColor: colors.white }]}>
            {/* Student Selection */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.gray700 }]}>
                Select Student{' '}
                <Text style={[styles.required, { color: colors.red500 }]}>
                  *
                </Text>
              </Text>

              <View style={styles.dropdownContainer}>
                <TouchableOpacity
                  style={[
                    styles.dropdown,
                    {
                      borderColor: colors.gray300,
                      backgroundColor: colors.white,
                    },
                  ]}
                  onPress={() =>
                    setUIState(prev => ({
                      ...prev,
                      dropdownVisible: !prev.dropdownVisible,
                    }))
                  }
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      {
                        color: formData.selectedStudent
                          ? colors.gray700
                          : colors.gray400,
                      },
                    ]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {formData.selectedStudent
                      ? `${formData.selectedStudent.rollno} - ${formData.selectedStudent.name}`
                      : 'Select a student'}
                  </Text>
                  {uiState.dropdownVisible ? (
                    <ChevronUpIcon />
                  ) : (
                    <ChevronDownIcon />
                  )}
                </TouchableOpacity>
                {uiState.dropdownVisible && (
                  <View
                    style={[
                      styles.dropdownList,
                      {
                        borderColor: colors.gray300,
                        backgroundColor: colors.white,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.searchContainer,
                        {
                          borderBottomColor: colors.gray200,
                          backgroundColor: colors.gray50,
                        },
                      ]}
                    >
                      <SearchIcon />
                      <TextInput
                        style={[styles.searchInput, { color: colors.gray700 }]}
                        placeholder="Search students..."
                        value={uiState.studentSearchText}
                        onChangeText={text =>
                          setUIState(prev => ({
                            ...prev,
                            studentSearchText: text,
                          }))
                        }
                        placeholderTextColor={colors.gray400}
                      />
                    </View>

                    <ScrollView
                      style={styles.studentList}
                      nestedScrollEnabled={true}
                      showsVerticalScrollIndicator={true}
                    >
                      {filteredStudents.length > 0 ? (
                        filteredStudents.map(student => (
                          <TouchableOpacity
                            key={student.rollno}
                            style={[
                              styles.studentItem,
                              {
                                backgroundColor:
                                  formData.selectedStudent?.rollno ===
                                  student.rollno
                                    ? colors.primaryLight
                                    : colors.white,
                              },
                            ]}
                            onPress={() => handleStudentSelect(student)}
                            activeOpacity={0.7}
                          >
                            <Text
                              style={[
                                styles.studentRollNo,
                                { color: colors.gray700 },
                              ]}
                            >
                              {student.rollno}
                            </Text>
                            <Text
                              style={[
                                styles.studentName,
                                { color: colors.gray600 },
                              ]}
                              numberOfLines={1}
                              ellipsizeMode="tail"
                            >
                              {student.name}
                            </Text>
                          </TouchableOpacity>
                        ))
                      ) : (
                        <View style={styles.emptyState}>
                          <Text
                            style={[
                              styles.emptyStateText,
                              { color: colors.gray400 },
                            ]}
                          >
                            No students found
                          </Text>
                        </View>
                      )}
                    </ScrollView>
                  </View>
                )}
              </View>
            </View>

            {/* Date Selection */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.gray700 }]}>
                Date{' '}
                <Text style={[styles.required, { color: colors.red500 }]}>
                  *
                </Text>
              </Text>
              <TouchableOpacity
                style={[
                  styles.pickerButton,
                  {
                    borderColor: colors.gray300,
                    backgroundColor: colors.white,
                  },
                ]}
                onPress={() =>
                  setUIState(prev => ({
                    ...prev,
                    isDatePickerVisible: true,
                  }))
                }
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.pickerText,
                    {
                      color: formData.selectedDate
                        ? colors.gray700
                        : colors.gray400,
                    },
                  ]}
                >
                  {formData.selectedDate
                    ? formatDate(formData.selectedDate)
                    : 'Select a date'}
                </Text>
                <CalendarIcon />
              </TouchableOpacity>
            </View>

            {/* Time Selection */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.gray700 }]}>
                Time{' '}
                <Text style={[styles.required, { color: colors.red500 }]}>
                  *
                </Text>
              </Text>
              <TouchableOpacity
                style={[
                  styles.pickerButton,
                  {
                    borderColor: colors.gray300,
                    backgroundColor: colors.white,
                  },
                ]}
                onPress={() =>
                  setUIState(prev => ({
                    ...prev,
                    isTimePickerVisible: true,
                  }))
                }
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.pickerText,
                    {
                      color: formData.selectedTime
                        ? colors.gray700
                        : colors.gray400,
                    },
                  ]}
                >
                  {formData.selectedTime
                    ? formatTime(formData.selectedTime)
                    : 'Select a time'}
                </Text>
                <ClockIcon />
              </TouchableOpacity>
            </View>

            {/* Description Input */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.gray700 }]}>
                Description{' '}
                <Text style={[styles.required, { color: colors.red500 }]}>
                  *
                </Text>
              </Text>
              <TextInput
                style={[
                  styles.textInput,
                  styles.descriptionInput,
                  {
                    borderColor: colors.gray300,
                    backgroundColor: colors.white,
                    color: colors.gray700,
                  },
                ]}
                placeholder="Describe the discipline violation in detail..."
                value={formData.description}
                onChangeText={text =>
                  setFormData(prev => ({
                    ...prev,
                    description: text,
                  }))
                }
                multiline={true}
                numberOfLines={4}
                placeholderTextColor={colors.gray400}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[
                styles.button,
                styles.cancelButton,
                {
                  backgroundColor: colors.white,
                  borderColor: colors.gray300,
                },
              ]}
              onPress={handleCancel}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.cancelButtonText, { color: colors.gray600 }]}
              >
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                styles.submitButton,
                {
                  backgroundColor: isFormValid()
                    ? colors.primary
                    : colors.gray300,
                },
              ]}
              onPress={handleSubmit}
              disabled={!isFormValid() || uiState.isSubmitting}
              activeOpacity={0.8}
            >
              <Text style={[styles.submitButtonText, { color: colors.white }]}>
                {uiState.isSubmitting ? 'Adding...' : 'Add Complaint'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Date Time Pickers */}
      <DateTimePickerModal
        isVisible={uiState.isDatePickerVisible}
        mode="date"
        onConfirm={handleDateConfirm}
        onCancel={() =>
          setUIState(prev => ({
            ...prev,
            isDatePickerVisible: false,
          }))
        }
        maximumDate={new Date()}
        // Custom styling for date picker to match theme
        textColor={colors.primary}
        accentColor={colors.primary}
      />

      <DateTimePickerModal
        isVisible={uiState.isTimePickerVisible}
        mode="time"
        onConfirm={handleTimeConfirm}
        onCancel={() =>
          setUIState(prev => ({
            ...prev,
            isTimePickerVisible: false,
          }))
        }
        is24Hour={false}
        // Custom styling for time picker to match theme
        textColor={colors.primary}
        accentColor={colors.primary}
      />
    </View>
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
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  backButton: {
    padding: 8,
    marginRight: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginRight: 40, // Compensate for back button
  },
  headerSpacer: {
    width: 40,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  formCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  required: {
    fontSize: 16,
  },
  dropdownContainer: {
    position: 'relative',
    zIndex: 1000,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 52,
  },
  dropdownText: {
    fontSize: 16,
    flex: 1,
    marginRight: 12,
  },
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    borderWidth: 1.5,
    borderRadius: 12,
    marginTop: 4,
    maxHeight: 240,
    zIndex: 1001,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    marginLeft: 12,
    paddingVertical: 4,
  },
  studentList: {
    maxHeight: 180,
  },
  studentItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  studentRollNo: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  studentName: {
    fontSize: 14,
  },
  emptyState: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  pickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 52,
  },
  pickerText: {
    fontSize: 16,
    flex: 1,
  },
  textInput: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  descriptionInput: {
    minHeight: 120,
    maxHeight: 200,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  cancelButton: {
    borderWidth: 1.5,
  },
  submitButton: {
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddDisciplineActivityScreen;
