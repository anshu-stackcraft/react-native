import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

const options = [
  "View contact",
  "Media, links & files",
  "Search in conversation",
  "Mute notifications",
  "Disappearing messages",
  "Clear chat",
  "Block contact",
  "Report contact",
];

export default function ChatOptionsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="mb-6 text-4xl font-bold text-white">Chat options</Text>
      <View className="space-y-3">
        {options.map((item) => (
          <TouchableOpacity key={item} className="rounded-3xl bg-slate-900 px-5 py-4">
            <Text className="text-base font-semibold text-white">{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
