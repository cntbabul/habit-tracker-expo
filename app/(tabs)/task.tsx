import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle } from "react-native-svg";

const { width } = Dimensions.get("window");

// --- Components ---

interface CircularProgressProps {
    size: number;
    strokeWidth: number;
    progress: number; // 0 to 1
    color: string;
    children?: React.ReactNode;
}

const CircularProgress = ({ size, strokeWidth, progress, color, children }: CircularProgressProps) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - progress * circumference;

    return (
        <View className="items-center justify-center" style={{ width: size, height: size }}>
            <Svg width={size} height={size} style={{ position: "absolute" }}>
                {/* Background Circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#E5E7EB" // gray-200
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {/* Progress Circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            {/* Centered Content */}
            <View className="absolute items-center justify-center">
                {children}
            </View>
        </View>
    );
};

interface DateItemProps {
    day: string;
    date: number;
    isActive?: boolean;
    progress?: number; // 0 to 1 for the ring around date
}

const DateItem = ({ day, date, isActive, progress = 0 }: DateItemProps) => {
    return (
        <View className="items-center mr-5">
            <Text className="text-gray-500 font-medium mb-2">{day}</Text>
            <View className="relative items-center justify-center">
                {/* Small Progress Ring around date */}
                <Svg width={40} height={40} style={{ position: "absolute" }}>
                    <Circle
                        cx={20}
                        cy={20}
                        r={18}
                        stroke="#E5E7EB"
                        strokeWidth={3}
                        fill="none"
                    />
                    <Circle
                        cx={20}
                        cy={20}
                        r={18}
                        stroke="#D97D54" // brown/terracotta
                        strokeWidth={3}
                        fill="none"
                        strokeDasharray={18 * 2 * Math.PI}
                        strokeDashoffset={18 * 2 * Math.PI * (1 - progress)}
                        strokeLinecap="round"
                        rotation="-90"
                        origin="20, 20"
                    />
                </Svg>
                <Text className={`text-base font-bold ${isActive ? "text-gray-900" : "text-gray-600"}`}>
                    {date}
                </Text>
            </View>
        </View>
    );
};

export default function HomeScreen() {
    const [waterCount, setWaterCount] = useState(3);
    const [sleepCount, setSleepCount] = useState(4);

    return (
        <SafeAreaView className="flex-1 bg-[#F9F9F9]" edges={['top']}>
            <ScrollView className="flex-1 px-5 pt-2" showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View className="flex-row items-center justify-between mb-8">
                    <Image
                        source={{ uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d" }}
                        className="w-12 h-12 rounded-full border-2 border-white"
                    />
                    <Text className="text-3xl font-bold text-gray-900 ml-4 flex-1">Today</Text>
                    <TouchableOpacity className="w-12 h-12 rounded-full bg-[#A05E46] items-center justify-center shadow-sm">
                        <Ionicons name="add" size={32} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Date Strip */}
                <View className="flex-row justify-between mb-8">
                    <DateItem day="Mon" date={1} progress={0.4} />
                    <DateItem day="Tue" date={2} progress={0.7} />
                    <DateItem day="Wed" date={3} progress={0.2} />
                    <DateItem day="Thu" date={4} progress={1.0} isActive />
                    <DateItem day="Fri" date={5} progress={0.5} />
                    <DateItem day="Sat" date={6} progress={0.8} />
                    <DateItem day="Sun" date={7} progress={0} />
                </View>

                {/* "Daily check-in" Title */}
                <Text className="text-xl font-bold text-gray-900 mb-5">Daily check-in</Text>

                {/* Habits Grid */}
                <View className="flex-row flex-wrap justify-between">
                    {/* Water Card */}
                    <View className="w-[48%] bg-white rounded-3xl p-5 mb-4 shadow-sm border border-gray-100 items-center">
                        <View className="w-full flex-row justify-between items-start mb-2">
                            <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                                {/* Water Icon placeholder, using generic circle as in design */}
                            </View>
                            <Text className="text-lg font-medium text-gray-900 mt-1">Water</Text>
                        </View>

                        <View className="my-4">
                            <CircularProgress size={100} strokeWidth={8} progress={waterCount / 4} color="#FBBF24">
                                <View className="items-center">
                                    <Text className="text-xl font-bold text-gray-900">{waterCount}/4</Text>
                                    <Text className="text-gray-500 text-sm">glass</Text>
                                </View>
                            </CircularProgress>
                        </View>

                        {/* Counter Controls */}
                        <View className="flex-row items-center bg-gray-100 rounded-2xl w-full justify-between px-2 py-1 h-12 mt-2">
                            <TouchableOpacity
                                onPress={() => setWaterCount(Math.max(0, waterCount - 1))}
                                className="w-10 h-full items-center justify-center"
                            >
                                <Text className="text-xl text-gray-400 font-medium">-</Text>
                            </TouchableOpacity>
                            <View className="h-4 w-[1px] bg-gray-300" />
                            <TouchableOpacity
                                onPress={() => setWaterCount(Math.min(4, waterCount + 1))}
                                className="w-10 h-full items-center justify-center"
                            >
                                <Text className="text-xl text-gray-400 font-medium">+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Sleep Card */}
                    <View className="w-[48%] bg-white rounded-3xl p-5 mb-4 shadow-sm border border-gray-100 items-center">
                        <View className="w-full flex-row justify-between items-start mb-2">
                            <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center">
                                {/* Sleep Icon placeholder */}
                            </View>
                            <Text className="text-lg font-medium text-gray-900 mt-1">Sleep</Text>
                        </View>

                        <View className="my-4">
                            <CircularProgress size={100} strokeWidth={8} progress={sleepCount / 6} color="#4F46E5">
                                <View className="items-center">
                                    <Text className="text-xl font-bold text-gray-900">{sleepCount}/6</Text>
                                    <Text className="text-gray-500 text-sm">hours</Text>
                                </View>
                            </CircularProgress>
                        </View>

                        {/* Counter Controls */}
                        <View className="flex-row items-center bg-gray-100 rounded-2xl w-full justify-between px-2 py-1 h-12 mt-2">
                            <TouchableOpacity
                                onPress={() => setSleepCount(Math.max(0, sleepCount - 1))}
                                className="w-10 h-full items-center justify-center"
                            >
                                <Text className="text-xl text-gray-400 font-medium">-</Text>
                            </TouchableOpacity>
                            <View className="h-4 w-[1px] bg-gray-300" />
                            <TouchableOpacity
                                onPress={() => setSleepCount(Math.min(12, sleepCount + 1))}
                                className="w-10 h-full items-center justify-center"
                            >
                                <Text className="text-xl text-gray-400 font-medium">+</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Habits List Section */}
                <View className="mb-8">
                    {/* Meditation Item */}
                    <View className="flex-row items-center bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100 relative">
                        {/* Timer Badge */}
                        <View className="absolute top-0 right-0 -mt-3 -mr-2 bg-[#DC2626] px-2 py-1 rounded-lg z-10">
                            <Text className="text-white text-xs font-bold">01:11:52</Text>
                        </View>

                        <View className="w-12 h-12 rounded-full bg-gray-50 items-center justify-center mr-4">
                            <Ionicons name="body-outline" size={24} color="#9CA3AF" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-medium text-gray-800">Meditation</Text>
                            <Text className="text-gray-400 text-xs">start at 08:00 AM</Text>
                        </View>
                        <TouchableOpacity className="w-8 h-8 bg-[#8B8B9E] rounded-lg items-center justify-center">
                            <Ionicons name="checkmark" size={20} color="white" />
                        </TouchableOpacity>
                    </View>

                    {/* Plant based diet Item */}
                    <View className="flex-row items-center bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100">
                        <View className="w-12 h-12 rounded-full bg-gray-50 items-center justify-center mr-4">
                            <Ionicons name="leaf-outline" size={24} color="#9CA3AF" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-medium text-gray-800">Plant based diet</Text>
                            <Text className="text-gray-400 text-xs">start at 10:00 AM</Text>
                        </View>
                        <TouchableOpacity className="w-8 h-8 border-2 border-gray-300 rounded-lg items-center justify-center">
                            {/* Unchecked */}
                        </TouchableOpacity>
                    </View>

                    {/* Contribute to open source Item */}
                    <View className="flex-row items-center bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100">
                        <View className="w-12 h-12 rounded-full bg-gray-50 items-center justify-center mr-4">
                            <Ionicons name="logo-github" size={24} color="#9CA3AF" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-medium text-gray-800">Contribute to open source</Text>
                            <Text className="text-gray-400 text-xs">start at 10:30 AM</Text>
                        </View>
                        <TouchableOpacity className="w-8 h-8 border-2 border-gray-300 rounded-lg items-center justify-center">
                            {/* Unchecked */}
                        </TouchableOpacity>
                    </View>

                    {/* Workout Item */}
                    <View className="flex-row items-center bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100">
                        <View className="w-12 h-12 rounded-full bg-gray-50 items-center justify-center mr-4">
                            <Ionicons name="barbell-outline" size={24} color="#9CA3AF" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-medium text-gray-800">Workout</Text>
                            <Text className="text-gray-400 text-xs">start at 08:00 PM</Text>
                        </View>
                        <TouchableOpacity className="w-8 h-8 bg-[#8B8B9E] rounded-lg items-center justify-center">
                            <Ionicons name="checkmark" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
