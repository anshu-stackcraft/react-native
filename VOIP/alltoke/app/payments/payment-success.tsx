import { Link } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function PaymentSuccessScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <View className="flex-1 items-center justify-center">
        <View className="mb-8 h-32 w-32 items-center justify-center rounded-full bg-cyan-500/20">
          <Text className="text-5xl">✔️</Text>
        </View>
        <Text className="text-4xl font-bold text-white">Payment successful</Text>
        <Text className="mt-4 text-center text-slate-300">Your virtual number is ready and your subscription is now active.</Text>
      </View>
      <Link href="/home" asChild>
        <TouchableOpacity className="rounded-3xl bg-cyan-500 px-6 py-4">
          <Text className="text-center text-base font-semibold text-slate-950">Go to dashboard</Text>
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  );
}
