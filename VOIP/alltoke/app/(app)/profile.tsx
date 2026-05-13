import { Link } from "expo-router";
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const menuItems = [
  { title: "Edit Profile", route: "/profile/edit", icon: "person-outline" },
  { title: "My Numbers", route: "/billing/numbers", icon: "call-outline" },
  { title: "Wallet", route: "/wallet", icon: "wallet-outline", rightText: "$12.50" },
  { title: "Settings", route: "/settings", icon: "settings-outline" },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc]">
      <ScrollView>
        <View className="items-center px-6 pt-12 pb-6">
          <View className="mb-4 h-24 w-24 items-center justify-center rounded-full bg-gray-200">
            <Text className="text-3xl font-bold text-gray-500">JD</Text>
          </View>
          <Text className="text-2xl font-bold text-black">John Doe</Text>
          <Text className="mt-1 text-sm text-gray-500">+1 202 555 0186</Text>
        </View>

        <View className="mt-4 px-6 space-y-4">
          {menuItems.map((item) => (
            <Link key={item.route} href={item.route as any} asChild>
              <TouchableOpacity className="flex-row items-center justify-between rounded-2xl bg-white border border-gray-100 px-5 py-4 shadow-sm">
                <View className="flex-row items-center">
                  <Ionicons name={item.icon as any} size={20} color="gray" />
                  <Text className="ml-4 text-base font-medium text-black">{item.title}</Text>
                </View>
                <View className="flex-row items-center">
                  {item.rightText && (
                    <Text className="mr-2 text-sm text-gray-500">{item.rightText}</Text>
                  )}
                  <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
                </View>
              </TouchableOpacity>
            </Link>
          ))}

          <TouchableOpacity className="mt-4 flex-row items-center justify-between rounded-2xl bg-white border border-gray-100 px-5 py-4 shadow-sm">
            <View className="flex-row items-center">
              <Ionicons name="log-out-outline" size={20} color="red" />
              <Text className="ml-4 text-base font-medium text-red-500">Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
