import { Link } from "expo-router";
import { FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const transactions = [
  { id: "1", title: "Added Money", amount: "+$10.00", date: "10 May 2024", icon: "add-circle-outline", color: "text-green-500" },
  { id: "2", title: "Call to Alice", amount: "-$0.20", date: "09 May 2024", icon: "call-outline", color: "text-black" },
  { id: "3", title: "Virtual Number", amount: "-$1.99", date: "08 May 2024", icon: "call-outline", color: "text-black" },
  { id: "4", title: "Added Money", amount: "+$5.00", date: "05 May 2024", icon: "add-circle-outline", color: "text-green-500" },
];

export default function WalletScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc] px-6 py-8">
      <Text className="mb-6 mt-4 text-3xl font-bold text-black">Wallet</Text>
      
      <View className="mb-8 flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <View>
          <Text className="text-sm font-medium text-gray-500">Balance</Text>
          <Text className="mt-1 text-3xl font-bold text-black">$12.50</Text>
        </View>
        <Link href="/add-money" asChild>
          <TouchableOpacity className="rounded-full bg-black px-4 py-2">
            <Text className="text-sm font-semibold text-white">Add Money</Text>
          </TouchableOpacity>
        </Link>
      </View>
      
      <Text className="mb-4 text-lg font-bold text-black">Transaction History</Text>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 16 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center justify-between rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-sm">
            <View className="flex-row items-center">
              <View className="mr-4 h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                <Ionicons name={item.icon as any} size={20} color="black" />
              </View>
              <View>
                <Text className="text-base font-semibold text-black">{item.title}</Text>
                <Text className="mt-1 text-xs text-gray-500">{item.date}</Text>
              </View>
            </View>
            <Text className={`text-base font-semibold ${item.color}`}>{item.amount}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
