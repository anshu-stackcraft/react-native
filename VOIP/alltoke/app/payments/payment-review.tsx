import { Link } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function PaymentReviewScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="mb-6 text-4xl font-bold text-white">Review payment</Text>
      <View className="rounded-3xl bg-slate-900 px-5 py-5 space-y-3">
        <Text className="text-slate-300">Number</Text>
        <Text className="text-xl font-semibold text-white">+1 202 555 0186</Text>
        <Text className="mt-4 text-slate-300">Plan</Text>
        <Text className="text-xl font-semibold text-white">Monthly VOIP Pro</Text>
        <Text className="mt-4 text-slate-300">Amount</Text>
        <Text className="text-3xl font-bold text-cyan-400">$1.99</Text>
      </View>
      <Link href="/payments/payment-success" asChild>
        <TouchableOpacity className="mt-6 rounded-3xl bg-cyan-500 px-6 py-4">
          <Text className="text-center text-base font-semibold text-slate-950">Pay now</Text>
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  );
}
