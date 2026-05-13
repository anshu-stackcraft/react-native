import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Link } from "expo-router";

export default function CallProgressScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-10">
      <View className="flex-1 items-center justify-center">
        <View className="mb-8 h-40 w-40 items-center justify-center rounded-full bg-white/10">
          <Text className="text-5xl text-white">⏱️</Text>
        </View>
        <Text className="text-2xl font-semibold text-white">Alice Johnson</Text>
        <Text className="mt-2 text-slate-400">Calling • 00:12</Text>
      </View>

      <View className="space-y-3">
        <View className="rounded-3xl bg-slate-900 px-5 py-4">
          <Text className="text-base font-semibold text-white">Active call status</Text>
          <Text className="mt-2 text-slate-400">You are connected and audio is stable. Tap below to end or mute.</Text>
        </View>
        <View className="flex-row items-center justify-between gap-4">
          <TouchableOpacity className="flex-1 rounded-3xl bg-slate-800 px-5 py-4">
            <Text className="text-center text-base font-semibold text-white">Mute</Text>
          </TouchableOpacity>
          <Link href="/dynamic-call" asChild>
            <TouchableOpacity className="flex-1 rounded-3xl bg-cyan-500 px-5 py-4">
              <Text className="text-center text-base font-semibold text-slate-950">More</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
