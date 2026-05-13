import { FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { chats } from "../../data";

export default function ChatsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc]">
      <FlatList
        data={chats}
        ListHeaderComponent={
          <View className="px-6 pt-8 pb-6">
            <View className="mb-6 flex-row items-center justify-between">
              <Text className="text-3xl font-bold text-black">Messages</Text>
              <Link href="/messages/chat-options" asChild>
                <TouchableOpacity className="rounded-full bg-white shadow-sm border border-gray-100 h-10 w-10 items-center justify-center">
                  <Ionicons name="ellipsis-horizontal" size={20} color="black" />
                </TouchableOpacity>
              </Link>
            </View>
            <View className="flex-row items-center rounded-2xl bg-white px-4 py-3 border border-gray-200">
              <Ionicons name="search" size={20} color="gray" />
              <Text className="ml-2 text-gray-400">Search messages</Text>
            </View>
          </View>
        }
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 20, gap: 16 }}
        renderItem={({ item }) => (
          <Link href="/messages/chat-screen" asChild>
            <TouchableOpacity className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1">
                <View className="mr-4 h-12 w-12 items-center justify-center rounded-full bg-gray-200">
                  <Text className="text-lg font-bold text-gray-500">{item.name.charAt(0)}</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-black">{item.name}</Text>
                  <Text className={`mt-1 text-sm ${item.unread > 0 ? 'text-black font-medium' : 'text-gray-500'}`} numberOfLines={1}>
                    {item.lastMessage}
                  </Text>
                </View>
              </View>
              <View className="items-end gap-1">
                <Text className={`text-xs ${item.unread > 0 ? 'text-black font-semibold' : 'text-gray-400'}`}>{item.time}</Text>
                {item.unread > 0 ? (
                  <View className="h-5 w-5 items-center justify-center rounded-full bg-black">
                    <Text className="text-[10px] font-bold text-white">{item.unread}</Text>
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          </Link>
        )}
      />
    </SafeAreaView>
  );
}
