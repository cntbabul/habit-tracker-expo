import { Ionicons } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import React, { Fragment, useState } from "react";
import { Dimensions, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, G, Line, Polyline, Rect, Text as SvgText } from "react-native-svg";

const { width } = Dimensions.get("window");
const PADDING_HORIZONTAL = 24;
const CHART_WIDTH = width - PADDING_HORIZONTAL * 2;

// --- Components ---

const FilterButton = ({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) => (
    <TouchableOpacity
        onPress={() => {
            Haptics.selectionAsync();
            onPress();
        }}
        className={`w-10 h-10 rounded-xl items-center justify-center ${active ? "bg-indigo-500 shadow-md shadow-indigo-200" : "bg-transparent"}`}
    >
        <Text className={`font-black text-[10px] ${active ? "text-white" : "text-slate-400"}`}>{label}</Text>
    </TouchableOpacity>
);

const BarLineChart = () => {
    const data = [20, 45, 60, 100, 82, 48, 100]; // Percentages
    const labels = ["S", "M", "T", "W", "T", "F", "S"];
    const CHART_HEIGHT = 180;
    const BAR_WIDTH = 10;
    const SPACING = (CHART_WIDTH - 40) / (data.length - 1);

    const points = data.map((val, index) => {
        const x = 20 + index * SPACING + BAR_WIDTH / 2;
        const y = CHART_HEIGHT - (val / 100) * CHART_HEIGHT;
        return `${x},${y}`;
    }).join(" ");

    return (
        <View className="items-center bg-white p-6 rounded-[32px] border border-slate-50 shadow-sm">
            <Svg width={CHART_WIDTH} height={CHART_HEIGHT + 30}>
                {[0, 25, 50, 75, 100].map((val) => (
                    <Line
                        key={val}
                        x1="0"
                        y1={CHART_HEIGHT - (val / 100) * CHART_HEIGHT}
                        x2={CHART_WIDTH}
                        y2={CHART_HEIGHT - (val / 100) * CHART_HEIGHT}
                        stroke="#F1F5F9"
                        strokeDasharray="6 6"
                        strokeWidth="1"
                    />
                ))}

                {/* Bars */}
                {data.map((val, index) => (
                    <Rect
                        key={index}
                        x={20 + index * SPACING}
                        y={CHART_HEIGHT - (val / 100) * CHART_HEIGHT}
                        width={BAR_WIDTH}
                        height={(val / 100) * CHART_HEIGHT}
                        fill="#EEF2FF"
                        rx={5}
                    />
                ))}

                {/* Line Graph Overlay */}
                <Polyline
                    points={points}
                    fill="none"
                    stroke="#6366F1"
                    strokeWidth="3"
                    strokeLinecap="round"
                />

                {/* Data Nodes */}
                {data.map((val, index) => (
                    <Circle
                        key={`c-${index}`}
                        cx={20 + index * SPACING + BAR_WIDTH / 2}
                        cy={CHART_HEIGHT - (val / 100) * CHART_HEIGHT}
                        r="4"
                        fill="white"
                        stroke="#6366F1"
                        strokeWidth="2"
                    />
                ))}

                {/* X-Axis Labels */}
                {labels.map((label, index) => (
                    <SvgText
                        key={index}
                        x={20 + index * SPACING + BAR_WIDTH / 2}
                        y={CHART_HEIGHT + 20}
                        fontSize="10"
                        fontWeight="900"
                        fill="#94A3B8"
                        textAnchor="middle"
                    >
                        {label}
                    </SvgText>
                ))}
            </Svg>
        </View>
    );
};

const DonutChart = () => {
    const size = 200;
    const strokeWidth = 30;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;

    const segment1Dash = [circumference * 0.8, circumference];

    return (
        <View className="items-center justify-center" style={{ width: size, height: size }}>
            <Svg width={size} height={size}>
                {/* Okay part (Amber) */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#F59E0B"
                    strokeWidth={strokeWidth}
                    fill="none"
                    opacity={0.15}
                />
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#F59E0B"
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={[circumference * 0.2, circumference]}
                    strokeDashoffset={-circumference * 0.8}
                />
                {/* Excellent part (Indigo/Emerald) */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#6366F1"
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={segment1Dash}
                    strokeDashoffset={0}
                    strokeLinecap="round"
                />
            </Svg>
            <View className="absolute items-center justify-center rounded-full bg-slate-900 w-32 h-32 shadow-xl border-4 border-white">
                <Text className="text-white text-3xl font-black">80%</Text>
                <Text className="text-white/60 text-[10px] font-black uppercase tracking-widest mt-1">Excellent</Text>
            </View>
        </View>
    );
};

const ComparisonChart = () => {
    const data = [
        { month: 'Jan', current: 40, last: 20 },
        { month: 'Feb', current: 50, last: 40 },
        { month: 'Mar', current: 75, last: 25 },
        { month: 'Apr', current: 30, last: 20 },
        { month: 'May', current: 60, last: 40 },
        { month: 'Jun', current: 65, last: 30 },
    ];

    const CHART_HEIGHT = 160;
    const BAR_WIDTH = 8;
    const SPACING = (CHART_WIDTH - 60) / (data.length);

    return (
        <View className="items-center mt-4 bg-slate-50 p-6 rounded-[40px]">
            <Svg width={CHART_WIDTH} height={CHART_HEIGHT + 30}>
                {[0, 25, 50, 75].map((val) => (
                    <Fragment key={val}>
                        <Line
                            x1="30"
                            y1={CHART_HEIGHT - (val / 100) * CHART_HEIGHT}
                            x2={CHART_WIDTH}
                            y2={CHART_HEIGHT - (val / 100) * CHART_HEIGHT}
                            stroke="#E2E8F0"
                            strokeWidth="1"
                        />
                    </Fragment>
                ))}

                {data.map((item, index) => {
                    const xBase = 40 + index * SPACING;
                    return (
                        <G key={index}>
                            {/* Current Month Bar (Indigo) */}
                            <Rect
                                x={xBase}
                                y={CHART_HEIGHT - (item.current / 100) * CHART_HEIGHT}
                                width={BAR_WIDTH}
                                height={(item.current / 100) * CHART_HEIGHT}
                                fill="#6366F1"
                                rx={4}
                            />
                            {/* Last Month Bar (Slate/Red tinted) */}
                            <Rect
                                x={xBase + BAR_WIDTH + 4}
                                y={CHART_HEIGHT - (item.last / 100) * CHART_HEIGHT}
                                width={BAR_WIDTH}
                                height={(item.last / 100) * CHART_HEIGHT}
                                fill="#CBD5E1"
                                rx={4}
                            />
                            {/* X-Axis Label */}
                            <SvgText
                                x={xBase + BAR_WIDTH}
                                y={CHART_HEIGHT + 20}
                                fontSize="10"
                                fontWeight="900"
                                fill="#94A3B8"
                                textAnchor="middle"
                            >
                                {item.month}
                            </SvgText>
                        </G>
                    );
                })}
            </Svg>
        </View>
    );
};

export default function DashboardScreen() {
    const [filter, setFilter] = useState("D");

    return (
        <SafeAreaView className="flex-1 bg-[#FDFEFE]" edges={['top']}>
            <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View className="flex-row items-center justify-between mb-8">
                    <View>
                        <Text className="text-slate-400 text-[10px] font-black uppercase tracking-[2px]">Overview</Text>
                        <Text className="text-3xl font-black text-slate-800">Your Stats</Text>
                    </View>
                    <TouchableOpacity className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <Ionicons name="share-outline" size={20} color="#6366F1" />
                    </TouchableOpacity>
                </View>

                {/* Filter Bar */}
                <View className="flex-row justify-between bg-slate-50 p-2 rounded-2xl mb-10 border border-slate-100">
                    {["D", "W", "M", "3M", "6M", "Y"].map((f) => (
                        <FilterButton
                            key={f}
                            label={f}
                            active={filter === f}
                            onPress={() => setFilter(f)}
                        />
                    ))}
                </View>

                {/* Total Activities Chart */}
                <View className="mb-12">
                    <View className="flex-row justify-between items-end mb-6">
                        <View>
                            <Text className="text-slate-400 text-[10px] font-black uppercase tracking-[2px] mb-1">Activity Score</Text>
                            <Text className="text-5xl font-black text-slate-900">87%</Text>
                        </View>
                        <View className="bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 flex-row items-center">
                            <Ionicons name="caret-up" size={12} color="#10B981" />
                            <Text className="text-emerald-500 font-black text-[10px] ml-1">+12%</Text>
                        </View>
                    </View>
                    <BarLineChart />
                </View>

                {/* Daily Habits Overview */}
                <View className="mb-12">
                    <Text className="text-lg font-black text-slate-800 mb-8 ml-2">Internal Consistency</Text>
                    <View className="items-center mb-10">
                        <DonutChart />
                    </View>
                    <View className="flex-row justify-center space-x-6 bg-slate-50 p-6 rounded-[32px]">
                        <View className="items-center">
                            <View className="flex-row items-center mb-1">
                                <View className="w-2 h-2 rounded-full bg-indigo-500 mr-2" />
                                <Text className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Excellent</Text>
                            </View>
                            <Text className="text-xl font-black text-slate-800">80%</Text>
                        </View>
                        <View className="w-[1px] h-10 bg-slate-200" />
                        <View className="items-center">
                            <View className="flex-row items-center mb-1">
                                <View className="w-2 h-2 rounded-full bg-amber-500 mr-2" />
                                <Text className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Growth</Text>
                            </View>
                            <Text className="text-xl font-black text-slate-800">20%</Text>
                        </View>
                    </View>
                </View>

                {/* Habits Comparisons */}
                <View className="mb-16">
                    <Text className="text-lg font-black text-slate-800 mb-4 ml-2">Performance Trend</Text>
                    <View className="flex-row justify-center space-x-6 mb-2">
                        <View className="flex-row items-center">
                            <View className="w-2 h-2 rounded-full bg-indigo-500 mr-2" />
                            <Text className="text-slate-400 font-bold text-[10px] uppercase">Current</Text>
                        </View>
                        <View className="flex-row items-center">
                            <View className="w-2 h-2 rounded-full bg-slate-300 mr-2" />
                            <Text className="text-slate-400 font-bold text-[10px] uppercase">Previous</Text>
                        </View>
                    </View>
                    <ComparisonChart />
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
