import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from './styles';

import HomePage from './pages/Homepage';
import AddStudentPage from './pages/AddStudentPage';
import StudentListPage from './pages/StudentListPage';

const Stack = createStackNavigator();

export default function Dashboard() {
    return (
        <NavigationContainer>
            <Stack.Navigator 
                initialRouteName="Home"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: colors.primary,
                    },
                    headerTintColor: colors.textWhite,
                    headerTitleStyle: {
                        fontWeight: 'bold',
                        fontSize: 20,
                    },
                    headerTitleAlign: 'center',
                    cardStyle: {
                        backgroundColor: colors.background,
                    },
                }}
            >
                <Stack.Screen 
                    name="Home" 
                    component={HomePage}
                    options={{
                        headerShown: false,
                    }}
                />
                <Stack.Screen 
                    name="StudentList" 
                    component={StudentListPage}
                    options={{
                        title: 'Student Roster',
                    }}
                />
                <Stack.Screen 
                    name="AddStudent" 
                    component={AddStudentPage}
                    options={{
                        title: 'Add New Student',
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}