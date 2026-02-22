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
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { ID, Query } from "react-native-appwrite";
import { Swipeable } from "react-native-gesture-handler";

export default function Index() {
  const { logout, user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completedHabits, setCompletedHabits] = useState<string[]>([]);

  const swipeableRefs = useRef<{ [key: string]: Swipeable | null }>({});

  const completionCount = completedHabits.length;
  const totalHabits = habits.length;
  const progress = totalHabits > 0 ? (completionCount / totalHabits) : 0;

  const fetchHabits = async () => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        HABITS_COLLECTION_ID,
        [Query.equal("user_id", user?.$id ?? "")]
      );
      setHabits(response.documents as unknown as Habit[]);
    } catch (error) {
      console.error("Error fetching habits:", error);
    }
  };

  const fetchTodayCompletions = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const response = await databases.listDocuments(
        DATABASE_ID,
        COMPLETIONS_COLLECTION_ID,
        [
          Query.equal("user_id", user?.$id ?? ""),
          Query.greaterThanEqual("completed_at", today.toISOString()),
        ]
      );
      const completions = response.documents as unknown as HabitCompletion[];
      setCompletedHabits(completions.map((c) => c.habit_id));
    } catch (error) {
      console.error("Error fetching completions:", error);
    }
  };

  useEffect(() => {
    if (!user) return;

    fetchHabits();
    fetchTodayCompletions();

    const habitsChannel = `databases.${DATABASE_ID}.collections.${HABITS_COLLECTION_ID}.documents`;
    const unsubscribeHabits = client.subscribe(
      habitsChannel,
      (response: RealtimeResponse) => {
        if (
          response.events.includes("databases.*.collections.*.documents.*.create") ||
          response.events.includes("databases.*.collections.*.documents.*.delete") ||
          response.events.includes("databases.*.collections.*.documents.*.update")
        ) {
          fetchHabits();
        }
      }
    );

    const completionsChannel = `databases.${DATABASE_ID}.collections.${COMPLETIONS_COLLECTION_ID}.documents`;
    const unsubscribeCompletions = client.subscribe(
      completionsChannel,
      (response: RealtimeResponse) => {
        if (response.events.includes("databases.*.collections.*.documents.*.create")) {
          fetchTodayCompletions();
        }
      }
    );

    return () => {
      unsubscribeHabits();
      unsubscribeCompletions();
    };
  }, [user]);

  const handleDeleteHabit = async (id: string) => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      await databases.deleteDocument(DATABASE_ID, HABITS_COLLECTION_ID, id);
    } catch (error) {
      console.error("Error deleting habit:", error);
    }
  };

  const handleCompleteHabit = async (id: string) => {
    if (!user || completedHabits?.includes(id)) return;
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const currentDate = new Date().toISOString();
      await databases.createDocument(
        DATABASE_ID,
        COMPLETIONS_COLLECTION_ID,
        ID.unique(),
        {
          habit_id: id,
          user_id: user.$id,
          completed_at: currentDate,
        }
      );

      const habit = habits?.find((h) => h.$id === id);
      if (!habit) return;

      await databases.updateDocument(DATABASE_ID, HABITS_COLLECTION_ID, id, {
        streak_count: (habit.streak_count || 0) + 1,
        last_completed: currentDate,
      });
    } catch (error) {
      console.error("Error completing habit:", error);
    }
  };

  const isHabitCompleted = (habitId: string) =>
    completedHabits?.includes(habitId);

  const renderRightActions = (habitId: string) => (
    <View className="flex-1 justify-center items-end bg-[#4caf50] rounded-3xl mb-4 pr-6">
      <MaterialCommunityIcons
        name={isHabitCompleted(habitId) ? "check-all" : "check"}
        size={32}
        color={"#fff"}
      />
    </View>
  );

  const renderLeftActions = () => (
    <View className="flex-1 justify-center items-start bg-red-500 rounded-3xl mb-4 pl-6">
      <MaterialCommunityIcons
        name="trash-can-outline"
        size={32}
        color={"#fff"}
      />
    </View>
  );

  return (
    <View className="flex-1 bg-[#FDFEFE]">
      {/* Premium Gradient Header */}
      <LinearGradient
        colors={['#6366F1', '#4F46E5']}
        className="pt-14 pb-10 px-6 rounded-b-[40px] shadow-lg shadow-indigo-100"
      >
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-white/80 text-[10px] font-black uppercase tracking-widest">Dashboard</Text>
            <Text className="text-white text-3xl font-black">Hello, {user?.name.split(' ')[0]} 👋</Text>
          </View>
          <TouchableOpacity
            onPress={logout}
            className="bg-white/20 px-4 py-2 rounded-xl"
            activeOpacity={0.7}
          >
            <Text className="text-white font-bold text-xs">Logout</Text>
          </TouchableOpacity>
        </View>

        <View className="bg-white/10 p-5 rounded-3xl border border-white/20 shadow-xl shadow-indigo-900/10">
          <View className="flex-row justify-between items-end mb-3">
            <View>
              <Text className="text-white text-base font-bold">Today's Progress</Text>
              <Text className="text-white/60 text-[10px] font-black uppercase tracking-tighter">Stay Consistent!</Text>
            </View>
            <Text className="text-white text-3xl font-black">{Math.round(progress * 100)}%</Text>
          </View>
          <View className="h-3 bg-white/20 rounded-full overflow-hidden border border-white/5">
            <View
              className="h-full bg-white rounded-full shadow-sm"
              style={{ width: `${progress * 100}%` }}
            />
          </View>
          <Text className="text-white/80 text-[10px] mt-4 text-center font-black uppercase tracking-widest">
            {completionCount} of {totalHabits} habits completed
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-4 mt-6"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Text className="text-gray-800 text-lg font-bold mb-4 ml-2">Today's Tasks</Text>

        {habits?.length === 0 ? (
          <View className="flex-1 justify-center items-center py-20 bg-gray-50 rounded-[32px] border border-dashed border-gray-300">
            <MaterialCommunityIcons name="flower-tulip-outline" size={48} color="#94A3B8" />
            <Text className="text-gray-400 text-center font-medium mt-4">
              Your garden is empty.{"\n"}Add a habit to start growing!
            </Text>
          </View>
        ) : (
          habits?.map((habit) => (
            <Swipeable
              ref={(ref) => {
                swipeableRefs.current[habit.$id] = ref;
              }}
              key={habit.$id}
              overshootLeft={false}
              overshootRight={false}
              renderLeftActions={renderLeftActions}
              renderRightActions={() => renderRightActions(habit.$id)}
              onSwipeableOpen={(direction) => {
                if (direction === "left") {
                  handleDeleteHabit(habit.$id);
                } else if (direction === "right") {
                  handleCompleteHabit(habit.$id);
                }
                swipeableRefs.current[habit.$id]?.close();
              }}
            >
              <View
                className={`mb-4 rounded-[28px] bg-white p-5 shadow-sm border border-gray-100 ${isHabitCompleted(habit.$id) ? "bg-gray-50 border-gray-100" : "bg-white"
                  }`}
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.05,
                  shadowRadius: 10,
                  elevation: 2
                }}
              >
                <View className="flex-row items-center">
                  <View className={`w-12 h-12 rounded-2xl items-center justify-center ${isHabitCompleted(habit.$id) ? "bg-emerald-100" : "bg-indigo-50"
                    }`}>
                    <MaterialCommunityIcons
                      name={isHabitCompleted(habit.$id) ? "check-circle" : "circle-outline"}
                      size={24}
                      color={isHabitCompleted(habit.$id) ? "#10B981" : "#6366F1"}
                    />
                  </View>

                  <View className="flex-1 ml-4">
                    <Text className={`text-lg font-bold ${isHabitCompleted(habit.$id) ? "text-gray-400 line-through" : "text-slate-800"
                      }`}>
                      {habit.title}
                    </Text>
                    <Text className="text-gray-400 text-xs mt-0.5" numberOfLines={1}>
                      {habit.description || "No description provided"}
                    </Text>
                  </View>

                  <View className="items-end">
                    <View className="flex-row items-center bg-amber-50 rounded-lg px-2 py-1 mb-1">
                      <MaterialCommunityIcons name="fire" size={14} color="#F59E0B" />
                      <Text className="ml-1 text-[#F59E0B] font-bold text-[10px]">
                        {habit.streak_count || 0}
                      </Text>
                    </View>
                    <Text className="text-indigo-400 font-bold text-[10px] uppercase tracking-tighter">
                      {habit.frequency}
                    </Text>
                  </View>
                </View>
              </View>
            </Swipeable>
          ))
        )}
      </ScrollView>
    </View>
  );
}