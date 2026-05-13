import { Link } from "expo-router";
import { FlatList, SafeAreaView, Text, TouchableOpacity, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { recentCalls } from "../../data";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc]">
      <FlatList
        data={recentCalls}
        ListHeaderComponent={
          <>
            <View className="flex-row items-center justify-between px-6 pt-8 pb-6">
              <View>
                <Text className="text-2xl font-bold text-black">Hi, John 👋</Text>
                <Text className="mt-1 text-sm text-gray-500">+1 202 555 0186</Text>
              </View>
              <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">
                <Ionicons name="add" size={24} color="black" />
              </TouchableOpacity>
            </View>

            <View className="mx-6 mb-8 rounded-2xl bg-white p-6 shadow-sm border border-gray-100 flex-row items-center justify-between">
              <View>
                <Text className="text-3xl font-bold text-black">$12.50</Text>
                <Text className="mt-1 text-xs text-gray-500">Available Balance</Text>
              </View>
              <Link href="/add-money" asChild>
                <TouchableOpacity className="rounded-full bg-black px-4 py-2">
                  <Text className="text-sm font-semibold text-white">Add Money</Text>
                </TouchableOpacity>
              </Link>
            </View>

            <View className="mb-8 flex-row justify-between px-8">
              {[
                { title: "Call", icon: "call", route: "dialer" },
                { title: "Messages", icon: "chatbubble", route: "chats" },
                { title: "Contacts", icon: "people", route: "contacts" },
                { title: "Keypad", icon: "keypad", route: "dialer" },
              ].map((item) => (
                <Link href={("/" + item.route) as any} asChild key={item.title}>
                  <TouchableOpacity className="items-center">
                    <View className="mb-2 h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">
                      <Ionicons name={item.icon as any} size={24} color="black" />
                    </View>
                    <Text className="text-xs font-medium text-gray-600">{item.title}</Text>
                  </TouchableOpacity>
                </Link>
              ))}
            </View>

            <View className="mb-4 flex-row items-center justify-between px-6">
              <Text className="text-lg font-bold text-black">Recent Calls</Text>
              <TouchableOpacity>
                <Text className="text-sm font-semibold text-gray-500">View all</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        scrollEnabled={true}
        keyExtractor={(item) => item.phone}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 20, gap: 16 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <View className="mr-4 h-12 w-12 items-center justify-center rounded-full bg-gray-200">
                <Text className="text-lg font-bold text-gray-500">{item.name.charAt(0)}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-black">{item.name}</Text>
                <View className="flex-row items-center mt-1">
                  <Ionicons 
                    name={item.type === "Missed" ? "call-outline" : "call-outline"} 
                    size={12} 
                    color={item.type === "Missed" ? "red" : "gray"} 
                  />
                  <Text className={`ml-1 text-xs ${item.type === "Missed" ? "text-red-500" : "text-gray-500"}`}>
                    {item.time}
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">
              <Ionicons name="call" size={20} color="black" />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
