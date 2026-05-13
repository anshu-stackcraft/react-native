import { useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddCardScreen() {
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <ScrollView>
        <Text className="mb-6 text-4xl font-bold text-white">Add card</Text>
        <View className="space-y-4">
          <View className="rounded-3xl bg-slate-900 px-4 py-4">
            <Text className="mb-2 text-slate-300">Card number</Text>
            <TextInput
              className="h-12 rounded-2xl bg-slate-950 px-4 text-white"
              placeholder="4242 4242 4242 4242"
              placeholderTextColor="#94a3b8"
              value={number}
              onChangeText={setNumber}
              keyboardType="number-pad"
            />
          </View>
          <View className="flex-row gap-3">
            <View className="flex-1 rounded-3xl bg-slate-900 px-4 py-4">
              <Text className="mb-2 text-slate-300">Expiry</Text>
              <TextInput
                className="h-12 rounded-2xl bg-slate-950 px-4 text-white"
                placeholder="MM/YY"
                placeholderTextColor="#94a3b8"
                value={expiry}
                onChangeText={setExpiry}
              />
            </View>
            <View className="flex-1 rounded-3xl bg-slate-900 px-4 py-4">
              <Text className="mb-2 text-slate-300">CVV</Text>
              <TextInput
                className="h-12 rounded-2xl bg-slate-950 px-4 text-white"
                placeholder="123"
                placeholderTextColor="#94a3b8"
                value={cvv}
                onChangeText={setCvv}
                keyboardType="number-pad"
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        className="mt-6 rounded-3xl bg-cyan-500 px-6 py-4"
        onPress={() => router.push("/payments/payment-review")}
      >
        <Text className="text-center text-base font-semibold text-slate-950">Save card</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
