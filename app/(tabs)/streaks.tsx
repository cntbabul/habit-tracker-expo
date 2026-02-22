import { useAuth } from "@/context/AuthContext";
import {
    client,
    COMPLETIONS_COLLECTION_ID,
    DATABASE_ID,
    databases,
    HABITS_COLLECTION_ID,
    RealtimeResponse,
} from "@/lib/appwrite";
import { Habit, HabitCompletion } from "@/types/database.types";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { Query } from "react-native-appwrite";
import { ScrollView } from "react-native-gesture-handler";

export default function StreaksScreen() {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [completedHabits, setCompletedHabits] = useState<HabitCompletion[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            const habitsChannel = `databases.${DATABASE_ID}.collections.${HABITS_COLLECTION_ID}.documents`;
            const habitsSubscription = client.subscribe(
                habitsChannel,
                (response: RealtimeResponse) => {
                    if (
                        response.events.includes(
                            "databases.*.collections.*.documents.*.create"
                        )
                    ) {
                        fetchHabits();
                    } else if (
                        response.events.includes(
                            "databases.*.collections.*.documents.*.update"
                        )
                    ) {
                        fetchHabits();
                    } else if (
                        response.events.includes(
                            "databases.*.collections.*.documents.*.delete"
                        )
                    ) {
                        fetchHabits();
                    }
                }
            );

            const completionsChannel = `databases.${DATABASE_ID}.collections.${COMPLETIONS_COLLECTION_ID}.documents`;
            const completionsSubscription = client.subscribe(
                completionsChannel,
                (response: RealtimeResponse) => {
                    if (
                        response.events.includes(
                            "databases.*.collections.*.documents.*.create"
                        )
                    ) {
                        fetchCompletions();
                    }
                }
            );

            fetchHabits();
            fetchCompletions();

            return () => {
                habitsSubscription();
                completionsSubscription();
            };
        }
    }, [user]);

    const fetchHabits = async () => {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                HABITS_COLLECTION_ID,
                [Query.equal("user_id", user?.$id ?? "")]
            );
            setHabits(response.documents as unknown as Habit[]);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchCompletions = async () => {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COMPLETIONS_COLLECTION_ID,
                [Query.equal("user_id", user?.$id ?? "")]
            );
            const completions = response.documents as unknown as HabitCompletion[];
            setCompletedHabits(completions);
        } catch (error) {
            console.error(error);
        }
    };

    interface StreakData {
        streak: number;
        bestStreak: number;
        total: number;
    }

    const getStreakData = (habitId: string): StreakData => {
        const habitCompletions = completedHabits
            ?.filter((c) => c.habit_id === habitId)
            .sort(
                (a, b) =>
                    new Date(a.completed_at).getTime() -
                    new Date(b.completed_at).getTime()
            );

        if (habitCompletions?.length === 0) {
            return { streak: 0, bestStreak: 0, total: 0 };
        }

        // build streak data
        let streak = 0;
        let bestStreak = 0;
        let total = habitCompletions.length;

        let lastDate: Date | null = null;
        let currentStreak = 0;

        habitCompletions?.forEach((c) => {
            const date = new Date(c.completed_at);
            if (lastDate) {
                const diff =
                    (date.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24);

                if (diff <= 1.5) {
                    currentStreak += 1;
                } else {
                    currentStreak = 1;
                }
            } else {
                currentStreak = 1;
            }

            if (currentStreak > bestStreak) bestStreak = currentStreak;
            streak = currentStreak;
            lastDate = date;
        });

        return { streak, bestStreak, total };
    };

    const habitStreaks = habits.map((habit) => {
        const { streak, bestStreak, total } = getStreakData(habit.$id);
        return { habit, bestStreak, streak, total };
    });

    const rankedHabits = habitStreaks.sort((a, b) => b.bestStreak - a.bestStreak);

    const badgeColors = ["bg-[#FFD700]", "bg-[#94A3B8]", "bg-[#B45309]"];
    const trophyIcons = ["trophy", "trophy-variant", "trophy-outline"] as const;

    return (
        <View className="flex-1 bg-[#FDFEFE]">
            {/* Premium Gradient Header */}
            <LinearGradient
                colors={['#6366F1', '#4F46E5']}
                className="pt-14 pb-10 px-6 rounded-b-[40px] shadow-lg shadow-indigo-100 mb-6"
            >
                <Text className="text-white/65 text-[10px] font-black uppercase tracking-[2px]">Leaderboard</Text>
                <Text className="text-white text-3xl font-black">Success Path 🔥</Text>
            </LinearGradient>

            <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-4">
                {rankedHabits.length > 0 && (
                    <View className="mb-8 bg-white rounded-[32px] p-6 shadow-sm border border-indigo-50">
                        <View className="flex-row items-center mb-6">
                            <View className="bg-indigo-100 p-2 rounded-xl">
                                <MaterialCommunityIcons name="medal" size={24} color="#6366F1" />
                            </View>
                            <Text className="text-xl font-bold ml-3 text-slate-800 tracking-tight">
                                Top Performers
                            </Text>
                        </View>

                        {rankedHabits.slice(0, 3).map((item, key) => (
                            <View
                                key={key}
                                className={`flex-row items-center mb-4 p-4 rounded-2xl bg-slate-50 border border-slate-100`}
                            >
                                <View
                                    className={`w-10 h-10 rounded-full items-center justify-center mr-4 ${badgeColors[key]}`}
                                >
                                    <MaterialCommunityIcons name={trophyIcons[key]} size={20} color="white" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-base font-bold text-slate-700">
                                        {item.habit.title}
                                    </Text>
                                    <Text className="text-xs text-slate-400 capitalize">
                                        {item.habit.frequency} Goal
                                    </Text>
                                </View>
                                <View className="items-end">
                                    <Text className="text-lg font-black text-indigo-600">
                                        {item.bestStreak}
                                    </Text>
                                    <Text className="text-[10px] font-bold text-indigo-300 uppercase">Days</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                <Text className="text-gray-800 text-lg font-bold mb-4 ml-2">All Habits </Text>

                {habits.length === 0 ? (
                    <View className="py-20 justify-center items-center bg-gray-50 rounded-[32px] border border-dashed border-gray-300">
                        <MaterialCommunityIcons name="ghost-outline" size={48} color="#94A3B8" />
                        <Text className="text-gray-400 text-base mt-4 font-medium">No habits documented yet.</Text>
                    </View>
                ) : (
                    rankedHabits.map(({ habit, streak, bestStreak, total }, key) => (
                        <View
                            key={key}
                            className={`mb-4 rounded-[28px] bg-white p-6 shadow-sm border ${key === 0 ? "border-indigo-400 border-2" : "border-gray-100"
                                }`}
                        >
                            <View className="flex-row justify-between items-start mb-4">
                                <View className="flex-1 pr-4">
                                    <View className="flex-row items-center">
                                        <Text className="text-xl font-bold text-slate-800 mb-1">
                                            {habit.title}
                                        </Text>
                                        {key === 0 && (
                                            <MaterialCommunityIcons name="star" size={18} color="#6366F1" className="ml-2" />
                                        )}
                                    </View>
                                    <Text className="text-slate-400 text-xs italic" numberOfLines={1}>
                                        {habit.description || "The journey of a thousand miles..."}
                                    </Text>
                                </View>
                                <View className="bg-indigo-50 rounded-full px-3 py-1">
                                    <Text className="text-indigo-600 text-[10px] font-black uppercase tracking-widest">{habit.frequency}</Text>
                                </View>
                            </View>

                            <View className="flex-row justify-between pt-2">
                                <View className="items-center flex-1">
                                    <View className="bg-orange-50 w-12 h-12 rounded-2xl items-center justify-center mb-1">
                                        <Text className="text-lg">🔥</Text>
                                    </View>
                                    <Text className="font-bold text-slate-700">{streak}</Text>
                                    <Text className="text-[10px] text-slate-400 uppercase font-black">Current</Text>
                                </View>

                                <View className="items-center flex-1 border-x border-slate-50">
                                    <View className="bg-amber-50 w-12 h-12 rounded-2xl items-center justify-center mb-1">
                                        <Text className="text-lg">🏆</Text>
                                    </View>
                                    <Text className="font-bold text-slate-700">{bestStreak}</Text>
                                    <Text className="text-[10px] text-slate-400 uppercase font-black">Best</Text>
                                </View>

                                <View className="items-center flex-1">
                                    <View className="bg-emerald-50 w-12 h-12 rounded-2xl items-center justify-center mb-1">
                                        <Text className="text-lg">✅</Text>
                                    </View>
                                    <Text className="font-bold text-slate-700">{total}</Text>
                                    <Text className="text-[10px] text-slate-400 uppercase font-black">Total</Text>
                                </View>
                            </View>
                        </View>
                    ))
                )}
                <View className="h-10" />
            </ScrollView>
        </View>
    );
}
