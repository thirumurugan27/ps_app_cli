import { View, Text, Modal, Pressable, TextInput, ScrollView, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import DownArrow from '../../assets/svg/DownArrow';
export default function BookSlot({ slotData, func, close }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState('');
    const [selectedSlotData, setSelectedSlotData] = useState(null);
    const [searchText, setSearchText] = useState('');
    const [showError, setShowError] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(true);

    const handleSlotSelect = (slot) => {
        const slotText = `${slot.startTime} - ${slot.endTime} (${slot.date})`;
        setSelectedSlot(slotText);
        setSelectedSlotData(slot);
        setIsExpanded(false);
        setSearchText('');
        setShowError(false); // Hide error when slot is selected
    };

    const handleBookNow = () => {
        if (!selectedSlotData) {
            setShowError(true);
            return;
        }
        func(selectedSlotData);
        setIsModalVisible(false); // Close modal on successful booking
        close(); // Call the close function passed as prop
    };

    const handleClose = () => {
        setIsModalVisible(false);
        close(); // Call the close function passed as prop
    };

    const handleSearchChange = (text) => {
        setSearchText(text);
        // Show dropdown when user starts typing
        if (text.length > 0 && !isExpanded) {
            setIsExpanded(true);
        }
    };

    const handleToggleInput = () => {
        setIsExpanded((prev) => !prev);
        if (!isExpanded) {
            setSearchText(''); // Clear search when showing TextInput
        }
    };

    // Filter available slots and apply search filter
    const availableSlots = slotData.filter((slot) => slot.status === 'available');

    const filteredSlots = availableSlots.filter((slot) => {
        if (!searchText) return true;
        const slotText = `${slot.startTime} - ${slot.endTime} (${slot.date})`.toLowerCase();
        return slotText.includes(searchText.toLowerCase());
    });

    if (!isModalVisible) return null;

    return (
        <Modal transparent={true} animationType="fade" visible={isModalVisible}>
            <Pressable
                onPress={handleClose} // Close modal when pressing outside
                style={styles.overlay}
            >
                <Pressable
                    onPress={() => {}} // Prevent background press from propagating to modal content
                    style={styles.modalContent}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Book Slot</Text>
                    </View>

                    {/* Dropdown Section */}
                    <View style={styles.dropdownSection}>
                        <Text style={styles.label}>Slot Timings</Text>

                        {/* Error Message */}
                        {showError && (
                            <Text style={styles.errorText}>
                                Select a slot to continue
                            </Text>
                        )}

                        <View style={styles.inputContainer}>
                            {/* Show TextInput by default, or selected slot if one is chosen */}
                            {selectedSlotData ? (
                                <Pressable onPress={handleToggleInput}>
                                    <View style={styles.selectedSlotContainer}>
                                        <Text style={styles.selectedSlotText}>
                                            {selectedSlot}
                                        </Text>
                                        <DownArrow color='gray'/>
                                    </View>
                                </Pressable>
                            ) : (
                                <TextInput
                                    onPress={() => setIsExpanded(prev => !prev)}
                                    value={searchText}
                                    onChangeText={handleSearchChange}
                                    placeholder="Search slots..."
                                    style={styles.textInput}
                                    autoFocus={false} // Prevent keyboard from showing automatically
                                />
                            )}

                            {/* Dropdown List */}
                            {isExpanded && (
                                <View style={styles.dropdown}>
                                    <ScrollView 
                                        nestedScrollEnabled={true} 
                                        showsVerticalScrollIndicator={true}
                                        style={styles.scrollView}
                                    >
                                        {filteredSlots.length > 0 ? (
                                            filteredSlots.map((slot, index) => (
                                                <Pressable
                                                    key={index}
                                                    onPress={() => handleSlotSelect(slot)}
                                                    style={[
                                                        styles.slotItem,
                                                        index !== filteredSlots.length - 1 && styles.slotItemBorder
                                                    ]}
                                                >
                                                    <Text style={styles.slotTime}>
                                                        {slot.startTime} - {slot.endTime}
                                                    </Text>
                                                    <Text style={styles.slotDate}>{slot.date}</Text>
                                                </Pressable>
                                            ))
                                        ) : (
                                            <View style={styles.noSlotsContainer}>
                                                <Text style={styles.noSlotsText}>
                                                    {searchText ? 'No slots found' : 'No available slots'}
                                                </Text>
                                            </View>
                                        )}
                                    </ScrollView>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* Book Now Button */}
                    <Pressable
                        onPress={handleBookNow}
                        style={styles.bookButton}
                    >
                        <Text style={styles.bookButtonText}>
                            Book now
                        </Text>
                    </Pressable>
                </Pressable>
            </Pressable>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    modalContent: {
        borderRadius: 8,
        backgroundColor: 'white',
        width: '100%',
        maxHeight: '80%',
        padding: 18,
    },
    header: {
        marginBottom: 14,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
    },
    dropdownSection: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#374151',
        marginBottom: 8,
    },
    errorText: {
        color: '#EF4444',
        fontSize: 16,
        marginBottom: 8,
    },
    inputContainer: {
        position: 'relative',
    },
    selectedSlotContainer: {
        backgroundColor: '#f6f5fc',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectedSlotText: {
        fontSize: 16,
        color: '#111827',
    },
    dropdownArrow: {
        color: '#9CA3AF',
        fontSize: 18,
    },
    textInput: {
        backgroundColor: '#f6f5fc',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 4,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 16,
        color: '#111827',
    },
    dropdown: {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        marginTop: 8,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
        zIndex: 10,
        maxHeight: 256,
    },
    scrollView: {
        maxHeight: 256,
    },
    slotItem: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    slotItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    slotTime: {
        color: '#1F2937',
        fontSize: 14,
    },
    slotDate: {
        color: '#6B7280',
        fontSize: 14,
        marginTop: 2,
    },
    noSlotsContainer: {
        paddingHorizontal: 16,
        paddingVertical: 20,
    },
    noSlotsText: {
        color: '#6B7280',
        textAlign: 'center',
        fontSize: 16,
        fontWeight: '500',
    },
    bookButton: {
        width: '100%',
        paddingVertical: 13,
        borderRadius: 4,
        backgroundColor: '#7D53F6',
    },
    bookButtonText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 16,
        textAlign: 'center',
    },
});