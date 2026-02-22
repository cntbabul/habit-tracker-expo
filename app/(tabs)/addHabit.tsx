import { useAuth } from "@/context/AuthContext";
import { DATABASE_ID, databases, HABITS_COLLECTION_ID } from "@/lib/appwrite";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { ID } from "react-native-appwrite";

const FREQUENCIES = ["daily", "weekly", "monthly"] as const;
type Frequency = (typeof FREQUENCIES)[number];

export default function AddHabitScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [frequency, setFrequency] = useState<Frequency>("daily");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!user) return;
        setLoading(true);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        try {
            await databases.createDocument(
                DATABASE_ID,
                HABITS_COLLECTION_ID,
                ID.unique(),
                {
                    user_id: user.$id,
                    title,
                    description,
                    frequency,
                    streak_count: 0,
                    last_completed: new Date().toISOString(),
                }
            );
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setTitle("");
            setDescription("");
            setFrequency("daily");
            router.push("/");
        } catch (error) {
            console.error(error);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            if (error instanceof Error) {
                setError(error.message);
                return;
            }
            setError("There was an internal error creating habit")
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-white">
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1 }}
            >
                {/* Visual Header */}
                <LinearGradient
                    colors={['#6366F1', '#4F46E5']}
                    className="pt-16 pb-12 px-8 rounded-b-[40px] items-center"
                >
                    <View className="bg-white/20 p-4 rounded-3xl mb-4">
                        <MaterialCommunityIcons name="lightning-bolt" size={40} color="white" />
                    </View>
                    <Text className="text-3xl font-black text-white text-center">New Habit</Text>
                    <Text className="text-white/80 text-center mt-2 font-medium">
                        Small steps lead to big changes.
                    </Text>
                </LinearGradient>

                <View className="px-6 -mt-8">
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                        className="bg-white rounded-[32px] p-8 shadow-xl shadow-slate-200 border border-slate-50"
                    >
                        {/* Title Input */}
                        <View className="mb-6">
                            <Text className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-3 ml-2">
                                WHAT'S THE HABIT?
                            </Text>
                            <TextInput
                                className="px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 text-slate-700 font-bold text-base"
                                placeholder="e.g. Morning Meditation"
                                placeholderTextColor="#94A3B8"
                                value={title}
                                onChangeText={setTitle}
                            />
                        </View>

                        {/* Description Input */}
                        <View className="mb-6">
                            <Text className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-3 ml-2">
                                WHY DO THIS?
                            </Text>
                            <TextInput
                                className="px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 text-slate-700 font-medium text-base h-28"
                                placeholder="Describe your motivation..."
                                placeholderTextColor="#94A3B8"
                                value={description}
                                onChangeText={setDescription}
                                multiline
                                textAlignVertical="top"
                            />
                        </View>

                        {/* Frequency Selector */}
                        <View className="mb-8">
                            <Text className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-3 ml-2">
                                COMMITMENT
                            </Text>
                            <View className="flex-row bg-slate-100 rounded-2xl p-1.5">
                                {FREQUENCIES.map((freq) => (
                                    <TouchableOpacity
                                        key={freq}
                                        onPress={() => {
                                            Haptics.selectionAsync();
                                            setFrequency(freq);
                                        }}
                                        className={`flex-1 py-3 rounded-xl items-center ${frequency === freq ? 'bg-white shadow-sm border border-slate-200' : ''
                                            }`}
                                    >
                                        <Text className={`capitalize text-xs font-black ${frequency === freq ? 'text-indigo-600' : 'text-slate-400'
                                            }`}>
                                            {freq}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {error && (
                            <View className="bg-red-50 p-4 rounded-xl mb-6">
                                <Text className="text-red-500 text-center font-bold text-xs">{error}</Text>
                            </View>
                        )}

                        <TouchableOpacity
                            onPress={handleSubmit}
                            disabled={!title || !description || loading}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={!title || !description || loading ? ['#CBD5E0', '#B7BCC3'] : ['#6366F1', '#4F46E5']}
                                className="py-5 rounded-2xl items-center shadow-lg shadow-indigo-200"
                            >
                                {loading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <Text className="text-white font-black text-base uppercase tracking-widest">
                                        Create Habit
                                    </Text>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </View>

                {/* Motivational Quote */}
                <View className="p-10 items-center">
                    <MaterialCommunityIcons name="format-quote-open" size={24} color="#E2E8F0" />
                    <Text className="text-slate-300 text-center italic mt-2">
                        "Habits are the compound interest{"\n"}of self-improvement."
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
}


