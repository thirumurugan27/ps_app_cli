import { View, Text, Pressable, ScrollView, Linking, StyleSheet } from 'react-native';
import MaterialList from './MaterialList';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SlotBook from './SlotBook';

export default function CourseDetails() {
    const materials = [
        {
            "section": "Data Acquisition and Data Preprocessing",
            "completed": 1,
            "topics": [
                {
                    "id": 6087,
                    "title": "Data Acquisition and Data Preprocessing",
                    "content": "https://www.youtube.com/embed/sVBayDOXFuc?si=3lngLkn2Fm_zjwvS",
                    "type": "youtube",
                    "completed": true,
                    "pre_request": false,
                    "code": ""
                }
            ]
        },
        {
            "section": "Exploratory Data Analysis",
            "completed": 0,
            "topics": [
                {
                    "id": 6088,
                    "title": "Exploratory Data Analysis - 1",
                    "content": "https://www.youtube.com/embed/t4LOv9h-FJM?si=t6LIJ1t6hiLJE21A",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                },
                {
                    "id": 6089,
                    "title": "Exploratory Data Analysis - 2",
                    "content": "https://www.youtube.com/embed/yCDevFTNbC0?si=32MaoN-9yx4wFJFE",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                },
                {
                    "id": 6090,
                    "title": "Exploratory Data Analysis - 3",
                    "content": "https://www.youtube.com/embed/okhrFgaUwio?si=PLLXBx6FYupMSxjq",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                }
            ]
        },
        {
            "section": "Correlation analysis",
            "completed": 0,
            "topics": [
                {
                    "id": 6091,
                    "title": "Correlation analysis - 1",
                    "content": "https://www.youtube.com/embed/PEfQCv9nvSo?si=kj_TmoTrQPCrnQOn",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                },
                {
                    "id": 6092,
                    "title": "Correlation analysis - 2",
                    "content": "https://www.youtube.com/embed/G5FkaxWBtkM?si=TZdgg9bdVdILqMAo",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                }
            ]
        },
        {
            "section": "EDA using Tableau",
            "completed": 0,
            "topics": [
                {
                    "id": 6093,
                    "title": "EDA using Tableau",
                    "content": "https://www.youtube.com/embed/Se5j__mdyaI?si=Z1oBEaELoc-hP73I",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                }
            ]
        },
        {
            "section": "SQL for Data Science",
            "completed": 0,
            "topics": [
                {
                    "id": 6094,
                    "title": "SQL for Data Science - 1",
                    "content": "https://www.youtube.com/embed/sTiWTx0ifaM?si=wcT36A6J3lkLMir4",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                },
                {
                    "id": 6095,
                    "title": "SQL for Data Science - 2",
                    "content": "https://www.youtube.com/embed/TAHFF0hbAkE?si=6gNxG6ZT6-othaIk",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                },
                {
                    "id": 6096,
                    "title": "SQL for Data Science - 3",
                    "content": "https://www.youtube.com/embed/oEiMslSs0dE?si=0epsczQhtGdbRiVc",
                    "type": "youtube",
                    "completed": false,
                    "pre_request": false,
                    "code": ""
                }
            ]
        },
        {
            "section": "End to End Data Analytics Project",
            "completed": 1,
            "topics": [
                {
                    "id": 6097,
                    "title": "End to End Data Analytics Project",
                    "content": "https://www.youtube.com/embed/tT4V7zguCnc?si=UC96U6hYc60kSk73",
                    "type": "youtube",
                    "completed": true,
                    "pre_request": false,
                    "code": ""
                }
            ]
        }
    ];

    const slotTiming = [
      {
        startTime: '09:00',
        endTime: '10:00',
        status: 'available',
        date: 'Sept-15',
      },
      {
        startTime: '10:00',
        endTime: '11:00',
        status: 'available',
        date: 'Sept-15',
      },
      {
        startTime: '11:00',
        endTime: '12:00',
        status: 'booked',
        date: 'Jul-08',
      },
      {
        startTime: '14:00',
        endTime: '15:00',
        status: 'available',
        date: 'Jul-08',
      },
      {
        startTime: '15:00',
        endTime: '16:00',
        status: 'booked',
        date: 'Sept-01',
      },
      {
        startTime: '16:00',
        endTime: '17:00',
        status: 'available',
        date: 'Sept-01',
      },
      {
        startTime: '09:00',
        endTime: '10:00',
        status: 'available',
        date: 'Sept-21',
      },
      {
        startTime: '10:00',
        endTime: '11:00',
        status: 'available',
        date: 'Sept-21',
      },
      {
        startTime: '09:00',
        endTime: '10:00',
        status: 'available',
        date: 'Sept-20',
      },
      {
        startTime: '10:00',
        endTime: '11:00',
        status: 'available',
        date: 'Sept-20',
      },
    ];

    const [courseName, setCourseName] = useState('');
    const [topBox, setTopBox] = useState(null);
    const [showSlotBox, setShowSlotBox] = useState(false);

    useEffect(() => {
        async function getCourseNme() {
            try {
                const res = await AsyncStorage.getItem('course_name');
                setCourseName(res);
            } catch (err) {
                console.log('error: ', err);
            }
        }
        getCourseNme();
    }, []);

    useEffect(() => {
        if (materials) {
            if (materials[0]['topics'][0].type === 'text') {
                materials[0]['topics'][0].content = decodeHtmlContentAdvanced(materials[0]['topics'][0].content);
                setTopBox(materials[0]['topics']);
            } else {
                setTopBox(materials[0]['topics']);
            }
        }
    }, []);

    function handleTopBox(json) {
        if (json.type === 'text') {
            json.content = decodeHtmlContentAdvanced(json.content);
        }
        setTopBox([json]);
    }

    function decodeHtmlContentAdvanced(htmlContent, options = {}) {
        const {
            preserveBold = false,
            preserveItalic = false,
            customBulletPoint = '●',
            removeExtraSpaces = true
        } = options;

        if (!htmlContent || typeof htmlContent !== 'string') {
            return '';
        }

        let decoded = htmlContent
            // Decode unicode escapes
            .replace(/\\u003c/g, '<')
            .replace(/\\u003e/g, '>')
            .replace(/\\u0026/g, '&')
            .replace(/\\u0022/g, '"')
            .replace(/\\u0027/g, "'")
            .replace(/\\r\\n/g, '\n')
            .replace(/\\n/g, '\n')
            .replace(/\\r/g, '\n');

        // Handle bold tags based on preference
        if (preserveBold) {
            decoded = decoded.replace(/<b>(.*?)<\/b>/gi, '**$1**');
            decoded = decoded.replace(/<strong>(.*?)<\/strong>/gi, '**$1**');
        } else {
            decoded = decoded.replace(/<b>(.*?)<\/b>/gi, '$1');
            decoded = decoded.replace(/<strong>(.*?)<\/strong>/gi, '$1');
        }

        // Handle italic tags
        if (preserveItalic) {
            decoded = decoded.replace(/<i>(.*?)<\/i>/gi, '*$1*');
            decoded = decoded.replace(/<em>(.*?)<\/em>/gi, '*$1*');
        } else {
            decoded = decoded.replace(/<i>(.*?)<\/i>/gi, '$1');
            decoded = decoded.replace(/<em>(.*?)<\/em>/gi, '$1');
        }

        // Continue with other replacements
        decoded = decoded
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<p>/gi, '\n')
            .replace(/<\/p>/gi, '')
            .replace(/<div[^>]*>/gi, '')
            .replace(/<\/div>/gi, '')
            .replace(/<span[^>]*>/gi, '')
            .replace(/<\/span>/gi, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&apos;/g, "'");

        // Clean up formatting
        if (removeExtraSpaces) {
            decoded = decoded
                .replace(/\n\s*\n/g, '\n')
                .replace(/^\s+|\s+$/g, '')
                .replace(/\s{2,}/g, ' ');
        }

        return decoded;
    }

    function bookSlot(slotTime) {
        setShowSlotBox(false);
        console.log('slot booked successfully', slotTime);
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.topBox}>
                {topBox && (
                    <View>
                        <Text style={styles.topBoxTitle}>{topBox[0]?.title}</Text>
                        {topBox[0]?.type === 'youtube' ? (
                            <Pressable
                                onPress={() => Linking.openURL(`${topBox[0]?.content}`)}
                                style={styles.actionButton}
                            >
                                <Text style={styles.actionButtonText}>YouTube</Text>
                            </Pressable>
                        ) : topBox[0]?.type === 'link' ? (
                            <Pressable
                                onPress={() => Linking.openURL(`${topBox[0]?.content}`)}
                                style={styles.actionButton}
                            >
                                <Text style={styles.actionButtonText}>Open Link</Text>
                            </Pressable>
                        ) : (
                            <Text>{topBox[0]?.content}</Text>
                        )}
                        {topBox[0]?.completed === false && (
                            <Pressable
                                onPress={() => {
                                    if (topBox && topBox[0]) {
                                        const updated = [{ ...topBox[0], completed: true }];
                                        setTopBox(updated);
                                    }
                                }}
                                style={styles.actionButton}
                            >
                                <Text style={styles.actionButtonText}>Mark as Complete</Text>
                            </Pressable>
                        )}
                    </View>
                )}
            </View>

            <View style={styles.materialsContainer}>
                <Text style={styles.sectionTitle}>Course Materials</Text>
                {materials.map((item, id) => (
                    <View key={id}>
                        <MaterialList
                            serialNum={id + 1}
                            details={item}
                            HandleTopBox={handleTopBox}
                        />
                        <View style={styles.separator} />
                    </View>
                ))}
            </View>

            <View style={styles.courseDetailsContainer}>
                <Text style={styles.courseDetailsTitle}>Course Details</Text>
                <Text style={styles.courseName}>{courseName}</Text>
                <Pressable
                    onPress={() => setShowSlotBox(true)}
                    style={styles.bookSlotButton}
                >
                    <Text style={styles.bookSlotButtonText}>Book a Slot</Text>
                </Pressable>
            </View>

            {showSlotBox && (
                <SlotBook
                    slotData={slotTiming}
                    func={bookSlot}
                    close={() => setShowSlotBox(false)}
                />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingTop: 0,
        marginBottom: 50,
        backgroundColor: '#f6f5fc',
    },
    topBox: {
        backgroundColor: 'white',
        borderRadius: 8,
        marginTop: 60,
        marginBottom: 8,
        padding: 20,
    },
    topBoxTitle: {
        marginVertical: 10,
        fontWeight: '500',
        fontSize: 16,
    },
    actionButton: {
        marginVertical: 10,
        paddingVertical: 10,
        marginHorizontal: 40,
        backgroundColor: '#7D53F6',
        borderRadius: 8,
    },
    actionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
        textAlign: 'center',
    },
    materialsContainer: {
        backgroundColor: 'white',
        borderRadius: 8,
        marginVertical: 12,
    },
    sectionTitle: {
        margin: 20,
        fontWeight: '500',
    },
    separator: {
        backgroundColor: '#ddd7fc',
        height: 1,
        marginHorizontal: 10,
    },
    courseDetailsContainer: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 20,
        marginBottom: 20,
    },
    courseDetailsTitle: {
        fontWeight: '500',
        color: '#6b7280',
        fontSize: 16,
    },
    courseName: {
        marginVertical: 8,
        fontWeight: '500',
        fontSize: 16,
    },
    bookSlotButton: {
        backgroundColor: '#7D53F6',
        paddingVertical: 10,
        borderRadius: 8,
        marginVertical: 8,
    },
    bookSlotButtonText: {
        textAlign: 'center',
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
});