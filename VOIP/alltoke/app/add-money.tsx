import { useState } from "react";
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddMoneyScreen() {
  const [amount, setAmount] = useState("10");

  return (
    <SafeAreaView className="flex-1 bg-[#f8fafc] px-6 py-8">
      <ScrollView>
        <Text className="mb-8 mt-4 text-3xl font-bold text-black">Add Money</Text>

        <View className="mb-8 flex-row justify-between">
          {['10', '20', '50', '100'].map((option) => (
            <TouchableOpacity
              key={option}
              className={`h-12 w-[22%] items-center justify-center rounded-xl border ${amount === option ? 'border-black bg-black' : 'border-gray-200 bg-white'}`}
              onPress={() => setAmount(option)}
            >
              <Text className={`text-sm font-semibold ${amount === option ? 'text-white' : 'text-black'}`}>${option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="mb-8 rounded-2xl border border-gray-200 bg-white px-5 py-4">
          <Text className="mb-2 text-xs text-gray-500">Enter Amount</Text>
          <TextInput
            className="h-10 text-2xl font-bold text-black"
            placeholder="$10"
            placeholderTextColor="#9ca3af"
            value={`$ ${amount}`}
            onChangeText={(text) => setAmount(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
          />
        </View>

        <View className="rounded-2xl border border-gray-200 bg-white px-5 py-4 flex-row items-center justify-between">
          <Text className="text-sm font-semibold text-black">Payment Method</Text>
          <View className="flex-row items-center">
            <Text className="text-sm font-semibold text-gray-500 mr-2">💳 **** 4242</Text>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity className="mt-6 rounded-2xl bg-black px-6 py-4 shadow-sm">
        <Text className="text-center text-base font-semibold text-white">Add Money</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
