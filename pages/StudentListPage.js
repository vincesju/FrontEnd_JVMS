import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, RefreshControl, TouchableOpacity } from 'react-native';
import axios from 'axios';
import styles, { colors } from '../styles';

const API_URL = 'http://127.0.0.1:8000/api/students/';

export default function StudentListPage({ navigation }) {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true); 
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);

    const fetchStudents = async () => {
        try {
            setError(null);
            const res = await axios.get(API_URL);
            setStudents(res.data); 
        } catch (err) {
            console.error('Fetch error:', err);
            setError('Failed to fetch students. Please check server connection.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchStudents();
        setRefreshing(false);
    };

    const handleRetry = () => {
        setLoading(true);
        fetchStudents();
    };
    
    if (loading) {
        return (
            <View style={styles.activityIndicatorWrapper}>
                <ActivityIndicator size="large" color={colors.primary}/>
                <Text style={[styles.label, { marginTop: 20 }]}>Loading students...</Text>
            </View>
        );
    }

    if (error && students.length === 0) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={[styles.label, { color: colors.error, marginBottom: 20 }]}>
                    {error}
                </Text>
                <TouchableOpacity 
                    style={[styles.button, { backgroundColor: colors.primary }]}
                    onPress={handleRetry}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>🔄 Retry</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.button, { backgroundColor: colors.secondary, marginTop: 10 }]}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>← Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const renderItem = ({ item, index }) => (
        <View style={[
            styles.listItemContainer,
            { 
                borderLeftColor: index % 2 === 0 ? colors.primary : colors.secondary 
            }
        ]}>
            <Text style={styles.listItemName}>👤 {item.full_name}</Text>
            <Text style={styles.listItemDetails}>
                📚 {item.course} — Year {item.year_level}
            </Text>
            {item.student_id && (
                <Text style={[styles.listItemDetails, { fontSize: 12, marginTop: 4 }]}>
                    ID: {item.student_id}
                </Text>
            )}
        </View>
    );

    const ListHeader = () => (
        <View style={styles.listHeader}>
            <Text style={styles.title}>Student Roster</Text>
            <Text style={styles.subtitle}>
                {students.length} student{students.length !== 1 ? 's' : ''} found
            </Text>
        </View>
    );
    
    const EmptyList = () => (
        <View style={styles.emptyListContainer}>
            <Text style={styles.emptyListText}>📝 No students found</Text>
            <Text style={[styles.emptyListText, { fontSize: 14, marginTop: 10 }]}>
                Add some students to get started!
            </Text>
            <TouchableOpacity 
                style={[styles.button, { backgroundColor: colors.primary, marginTop: 20 }]}
                onPress={() => navigation.navigate('AddStudent')}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>👨‍🎓 Add First Student</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.listContainer}>
            <FlatList
                data={students}
                renderItem={renderItem}
                keyExtractor={(item) => item.student_id ? item.student_id.toString() : Math.random().toString()}
                refreshControl={
                    <RefreshControl 
                        refreshing={refreshing} 
                        onRefresh={onRefresh} 
                        colors={[colors.primary]}
                        tintColor={colors.primary}
                    />
                }
                ListHeaderComponent={students.length > 0 ? ListHeader : null}
                ListEmptyComponent={EmptyList}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                contentContainerStyle={{ 
                    paddingBottom: 40,
                    flexGrow: 1 
                }}
                showsVerticalScrollIndicator={false}
            />
            
            {students.length > 0 && (
                <View style={{ padding: 20, paddingBottom: 30 }}>
                    <TouchableOpacity 
                        style={[styles.button, { backgroundColor: colors.secondary }]}
                        onPress={() => navigation.navigate('AddStudent')}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>➕ Add Another Student</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}