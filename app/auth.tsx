import { useAuth } from '@/context/AuthContext';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';

const AuthScreen = () => {
    const { user, loginWithGoogle, loginAnonymously, isLoadingUser } = useAuth();

    useEffect(() => {
        if (user && !isLoadingUser) {
            // @ts-ignore
            router.replace('/(tabs)');
        }
    }, [user, isLoadingUser]);

    if (isLoadingUser) {
        return (
            <View className="flex-1 justify-center items-center bg-white">
                <ActivityIndicator size="large" color="#6366F1" />
            </View>
        );
    }

    return (
        <View className="flex-1 bg-white">
            <LinearGradient
                colors={['#6366F1', '#4F46E5']}
                className="flex-[0.6] items-center justify-center rounded-b-[60px] shadow-2xl shadow-indigo-200"
            >
                <View className="bg-white/20 p-6 rounded-[40px] mb-6">
                    <MaterialCommunityIcons name="lightning-bolt" size={80} color="white" />
                </View>
                <Text className="text-white text-4xl font-black tracking-tight">FocusFlow</Text>
                <Text className="text-white/80 text-lg font-medium mt-2">Master your habits, master your life.</Text>
            </LinearGradient>

            <View className="flex-[0.4] px-8 pt-12 items-center">
                <View className="w-full">
                    <Text className="text-slate-800 text-3xl font-black mb-2 text-center">Welcome</Text>
                    <Text className="text-slate-400 text-center mb-10 font-medium">
                        Join 10,000+ others achieving their goals every day.
                    </Text>

                    <TouchableOpacity
                        onPress={loginWithGoogle}
                        className="flex-row items-center justify-center bg-white border-2 border-slate-100 py-4 rounded-3xl shadow-sm mb-4 active:bg-slate-50"
                        activeOpacity={0.8}
                    >
                        <AntDesign name="google" size={24} color="#6366F1" />
                        <Text className="text-slate-700 font-black ml-3 text-base">Continue with Google</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={loginAnonymously}
                        className="flex-row items-center justify-center bg-slate-900 py-4 rounded-3xl shadow-lg active:bg-slate-800"
                        activeOpacity={0.8}
                    >
                        <MaterialCommunityIcons name="incognito" size={24} color="white" />
                        <Text className="text-white font-black ml-3 text-base">Explore as Guest</Text>
                    </TouchableOpacity>
                </View>

                <Text className="text-slate-300 text-[10px] mt-auto mb-6 uppercase border border-slate-100 px-4 py-1 rounded-full font-black tracking-widest">
                    v1.0.0 Stable
                </Text>
            </View>
        </View>
    );
};

export default AuthScreen;
