import React from 'react';
import { View, Text, TextInput, Alert, TouchableOpacity } from 'react-native';
import axios from 'axios';
import styles, { colors } from '../styles';

const API_URL = 'http://127.0.0.1:8000/api/students/'

export default function AddStudent({ navigation }) {
    const [fullName, setFullName] = React.useState('');
    const [course, setCourse] = React.useState('');
    const [yearLevel, setYearLevel] = React.useState('');

    const handleSubmit = async () => {
        if (!fullName || !course || !yearLevel) {
            Alert.alert('Validation Error', 'Please fill all fields.', [{ text: 'OK' }]);
            return;
        }
        
        const parsedYearLevel = parseInt(yearLevel, 10);
        if (isNaN(parsedYearLevel) || parsedYearLevel < 1) {
            Alert.alert('Validation Error', 'Year Level must be a positive number.', [{ text: 'OK' }]);
            setYearLevel('');
            return;
        }

        try {
            const payload = { 
                full_name: fullName,
                course: course,
                year_level: parsedYearLevel
            };

            const res = await axios.post(API_URL, payload);
            
            Alert.alert('Success', 'Student added successfully.', [{ text: 'OK', onPress: () => {
                setFullName('');
                setCourse('');
                setYearLevel('');
                navigation.navigate('StudentList');
            }}]);
            
        } catch (err) {
            console.error('API Error:', err.response ? err.response.data : err.message);
            Alert.alert('Error', 'Failed to add student. Please check server connection and data format.', [{ text: 'OK' }]);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.formContainer}>
                <Text style={styles.formTitle}>Add New Student</Text>

                <Text style={styles.label}>Full Name:</Text>
                <TextInput 
                    style={styles.input} 
                    value={fullName} 
                    onChangeText={setFullName}
                    placeholder='Enter full name (e.g., Juan Bano)'
                    placeholderTextColor={colors.placeholderLight}
                />
                
                <Text style={styles.label}>Course:</Text>
                <TextInput 
                    style={styles.input} 
                    value={course} 
                    onChangeText={setCourse}
                    placeholder='Enter course (e.g., Information Technology)'
                    placeholderTextColor={colors.placeholderLight}
                />
                
                <Text style={styles.label}>Year Level:</Text>
                <TextInput 
                    style={styles.input} 
                    value={yearLevel} 
                    onChangeText={setYearLevel} 
                    keyboardType='numeric'
                    placeholder='Enter year level (e.g., 1)'
                    placeholderTextColor={colors.placeholderLight}
                />
                
                <TouchableOpacity 
                    style={[styles.button, styles.submitButton]}
                    onPress={handleSubmit}
                >
                    <Text style={styles.buttonText}>Add Student</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}