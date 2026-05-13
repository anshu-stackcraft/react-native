import { FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { contacts } from "../../data";

export default function ContactsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc]">
      <FlatList
        data={contacts}
        ListHeaderComponent={
          <View className="px-6 pt-8 pb-6">
            <View className="mb-6 flex-row items-center justify-between">
              <Text className="text-3xl font-bold text-black">Contacts</Text>
              <Link href="/contacts/add-contact" asChild>
                <TouchableOpacity className="rounded-full bg-white shadow-sm border border-gray-100 h-10 w-10 items-center justify-center">
                  <Ionicons name="add" size={24} color="black" />
                </TouchableOpacity>
              </Link>
            </View>
            <View className="flex-row items-center rounded-2xl bg-white px-4 py-3 border border-gray-200">
              <Ionicons name="search" size={20} color="gray" />
              <Text className="ml-2 text-gray-400">Search contacts</Text>
            </View>
          </View>
        }
        keyExtractor={(item) => item.phone}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 20, gap: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <View className="mr-4 h-12 w-12 items-center justify-center rounded-full bg-gray-200">
                <Text className="text-lg font-bold text-gray-500">{item.initials}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-black">{item.name}</Text>
                <Text className="mt-1 text-sm text-gray-500">{item.phone}</Text>
              </View>
            </View>
            <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100">
              <Ionicons name="call-outline" size={20} color="black" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
