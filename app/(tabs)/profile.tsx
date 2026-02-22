import { useAuth } from "@/context/AuthContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

interface GeneralLinkType {
  title: string;
  icon: IconName;
  id?: number;
  to?: string;
  isToggle?: boolean;
}

const generalLinks: GeneralLinkType[] = [
  {
    title: "Personal Infos",
    icon: "account",
    id: 1,
    to: "/PersonalInfos",
  },
  {
    title: "Dark Mode",
    icon: "theme-light-dark",
    id: 2,
    isToggle: true,
  },
  {
    title: "Notifications",
    icon: "bell",
    id: 3,
    to: "/Notifications",
  },
  {
    title: "Security",
    icon: "lock",
    id: 4,
    to: "/Security",
  },
  {
    title: "Language",
    icon: "earth",
    id: 5,
    to: "/Language",
  },
];

const aboutLinks: GeneralLinkType[] = [
  {
    title: "About",
    icon: "information",
    id: 6,
    to: "/AboutUs",
  },
  {
    title: "Rate Us",
    icon: "star",
    id: 7,
    to: "/Rating",
  },
  {
    title: "Support",
    icon: "help-circle",
    id: 8,
    to: "/Support",
  },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-[#FDFEFE]">
      {/* Premium Gradient Header */}
      <LinearGradient
        colors={['#6366F1', '#4F46E5']}
        className="pt-14 pb-10 px-6 rounded-b-[40px] shadow-lg shadow-indigo-100 mb-6"
      >
        <Text className="text-white/65 text-[10px] font-black uppercase tracking-[2px]">Account Settings</Text>
        <Text className="text-white text-3xl font-black">Profile</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-4"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* User Card Section */}
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-indigo-50 mb-8 mt-2 items-center">
          <View className="w-24 h-24 bg-indigo-50 rounded-full items-center justify-center mb-4 border-4 border-white shadow-sm">
            <MaterialCommunityIcons
              name="account"
              size={56}
              color="#6366F1"
            />
            <TouchableOpacity
              className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md border border-gray-100"
              onPress={() => { }}
            >
              <MaterialCommunityIcons name="camera" size={16} color="#6366F1" />
            </TouchableOpacity>
          </View>

          <Text className="text-2xl font-bold text-slate-800">
            {user?.name || "Achiever"}
          </Text>
          <Text className="text-sm text-slate-400 mb-4">
            {user?.email || "user@habit-tracker.com"}
          </Text>

          <TouchableOpacity className="bg-indigo-500 px-6 py-2 rounded-full">
            <Text className="text-white font-bold text-xs uppercase tracking-widest">Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* General Settings */}
        <View className="mb-8">
          <Text className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-4 ml-4">
            PREFERENCES
          </Text>
          <View className="bg-white rounded-[32px] p-2 shadow-sm border border-gray-100">
            {generalLinks.map((l, idx) => (
              <LinkItem
                key={`${l.id}-${l.to}`}
                item={l}
                isLast={idx === generalLinks.length - 1}
                isDarkMode={isDarkMode}
                onToggle={toggleTheme}
                onPress={() => l.to && router.push(l.to as any)}
              />
            ))}
          </View>
        </View>

        {/* About Settings */}
        <View className="mb-8">
          <Text className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-4 ml-4">
            RESOURCES
          </Text>
          <View className="bg-white rounded-[32px] p-2 shadow-sm border border-gray-100">
            {aboutLinks.map((l, idx) => (
              <LinkItem
                key={`${l.id}-${l.to}`}
                item={l}
                isLast={idx === aboutLinks.length - 1}
                onPress={() => l.to && router.push(l.to as any)}
              />
            ))}
          </View>
        </View>

        {/* Logout Section */}
        <TouchableOpacity
          onPress={logout}
          className="flex-row items-center justify-center bg-red-50 p-5 rounded-[28px] border border-red-100 mb-10"
        >
          <MaterialCommunityIcons name="logout" size={20} color="#EF4444" />
          <Text className="text-red-500 font-bold ml-3 text-base">Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

interface LinkItemProps {
  item: GeneralLinkType;
  isLast?: boolean;
  onPress?: () => void;
  isDarkMode?: boolean;
  onToggle?: () => void;
  variant?: "default" | "danger";
}

function LinkItem({
  item,
  isLast,
  onPress,
  isDarkMode,
  onToggle,
  variant = "default",
}: LinkItemProps) {
  const isDanger = variant === "danger";

  return (
    <View>
      <TouchableOpacity
        className="flex-row justify-between items-center py-5 px-4 active:bg-slate-50 rounded-2xl"
        onPress={item.isToggle ? onToggle : onPress}
      >
        <View className="flex-row items-center">
          <View
            className={`w-10 h-10 items-center justify-center rounded-2xl ${isDanger ? "bg-red-50" : "bg-slate-50"
              }`}
          >
            <MaterialCommunityIcons
              name={item.icon}
              size={20}
              color={isDanger ? "#EF4444" : "#64748B"}
            />
          </View>
          <Text
            className={`text-base font-bold ml-4 ${isDanger ? "text-red-500" : "text-slate-700"
              }`}
          >
            {item.title}
          </Text>
        </View>

        {item.isToggle ? (
          <Switch
            value={isDarkMode}
            onValueChange={onToggle}
            trackColor={{ false: "#E2E8F0", true: "#6366F1" }}
            thumbColor="#FFFFFF"
          />
        ) : (
          !isDanger && (
            <MaterialCommunityIcons
              name="chevron-right"
              size={20}
              color="#CBD5E1"
            />
          )
        )}
      </TouchableOpacity>
      {!isLast && <View className="h-[1px] bg-slate-50 mx-4" />}
    </View>
  );
}
