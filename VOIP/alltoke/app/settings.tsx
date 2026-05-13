import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const items = [
  { name: "Account", icon: "person-outline" },
  { name: "Preferences", icon: "options-outline" },
  { name: "Call Settings", icon: "call-outline" },
  { name: "Message Settings", icon: "chatbubble-outline" },
  { name: "Privacy", icon: "lock-closed-outline" },
  { name: "Notifications", icon: "notifications-outline" },
  { name: "Blocked Contacts", icon: "close-circle-outline" },
  { name: "About App", icon: "information-circle-outline" },
];

export default function SettingsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc] px-6 py-8">
      <Text className="mb-8 mt-4 text-3xl font-bold text-black">Settings</Text>
      <View className="space-y-4">
        {items.map((item) => (
          <TouchableOpacity key={item.name} className="flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
            <View className="flex-row items-center">
              <Ionicons name={item.icon as any} size={20} color="black" />
              <Text className="ml-4 text-base font-medium text-black">{item.name}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
