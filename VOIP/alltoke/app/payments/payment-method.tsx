import { Link } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

const methods = ["Add new card", "Apple Pay", "Google Pay", "PayPal"];

export default function PaymentMethodScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="mb-6 text-4xl font-bold text-white">Payment method</Text>
      <View className="space-y-4">
        {methods.map((method) => (
          <View key={method} className="rounded-3xl bg-slate-900 px-5 py-4">
            <Text className="text-base font-semibold text-white">{method}</Text>
          </View>
        ))}
      </View>
      <Link href="/payments/add-card" asChild>
        <TouchableOpacity className="mt-6 rounded-3xl bg-cyan-500 px-6 py-4">
          <Text className="text-center text-base font-semibold text-slate-950">Add card</Text>
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  );
}
