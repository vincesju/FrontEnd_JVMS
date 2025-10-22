import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles'; 

export default function HomePage({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={[styles.card, { marginTop: 20 }]}>
                <Text style={styles.title}>Student Manager</Text>
                <Text style={styles.subtitle}>
                    Welcome! Manage your student records with ease. 
                    Add new students or view existing records.
                </Text>
            </View>
            
            <View style={{ marginTop: 40 }}>
                <TouchableOpacity
                    style={styles.homeButton}
                    onPress={() => navigation.navigate('StudentList')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>📚 View Students</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.homeButton, styles.secondaryButton]}
                    onPress={() => navigation.navigate('AddStudent')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>👨‍🎓 Add New Student</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}