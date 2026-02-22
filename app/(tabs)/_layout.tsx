import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderTopColor: '#F1F5F9',
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: '#6366F1',
                tabBarInactiveTintColor: '#94A3B8',
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '900',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Habits",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialIcons name="calendar-today" size={22} color={color} />
                    )
                }}
            />
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: "Stats",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="view-dashboard-outline" size={24} color={color} />
                    )
                }}
            />
            <Tabs.Screen
                name="streaks"
                options={{
                    title: "Streaks",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="fire" size={24} color={color} />
                    )
                }} />
            <Tabs.Screen
                name="addHabit"
                options={{
                    title: "New",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="plus-circle" size={28} color={color} />
                    )
                }} />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="account-circle-outline" size={24} color={color} />
                    )
                }} />
        </Tabs>
    );
}