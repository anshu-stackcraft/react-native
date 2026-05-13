import { SafeAreaView, FlatList, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const notifications = [
  { id: "1", title: "Calls", detail: "All calls", icon: "call-outline" },
  { id: "2", title: "Messages", detail: "All messages", icon: "chatbubble-outline" },
  { id: "3", title: "Promotions", detail: "Offers and updates", icon: "pricetag-outline" },
  { id: "4", title: "Payments", detail: "Payment updates", icon: "card-outline" },
  { id: "5", title: "App Updates", detail: "Latest features", icon: "cloud-download-outline" },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc] px-6 py-8">
      <Text className="mb-8 mt-4 text-3xl font-bold text-black">Notifications</Text>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 16 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
            <View className="flex-row items-center">
              <Ionicons name={item.icon as any} size={24} color="black" />
              <View className="ml-4">
                <Text className="text-base font-semibold text-black">{item.title}</Text>
                <Text className="mt-1 text-xs text-gray-500">{item.detail}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
