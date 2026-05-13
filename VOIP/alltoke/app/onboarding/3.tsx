import { Link } from "expo-router";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingThree() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-10">
      <View className="flex-1 items-center justify-center">
        <View className="mb-10 h-56 w-56 items-center justify-center rounded-full bg-white/10">
          <Text className="text-6xl text-white">🔒</Text>
        </View>
        <Text className="text-4xl font-bold text-white">Secure & private</Text>
        <Text className="mt-4 text-center text-base text-slate-300">Your calls and messages are encrypted and managed inside your personal VOIP wallet.</Text>
      </View>

      <View className="space-y-4">
        <Link href="/login" asChild>
          <TouchableOpacity className="rounded-3xl bg-cyan-500 px-6 py-4">
            <Text className="text-center text-base font-semibold text-slate-950">Get Started</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
