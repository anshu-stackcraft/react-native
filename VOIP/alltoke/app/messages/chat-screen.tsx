import { useState } from "react";
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ChatScreen() {
  const [message, setMessage] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-4 py-6">
      <Text className="mb-4 text-3xl font-bold text-white">Alice Johnson</Text>
      <ScrollView className="mb-4 flex-1 space-y-3">
        <View className="self-start rounded-3xl bg-slate-900 px-4 py-3">
          <Text className="text-slate-300">Hey John, how are you?</Text>
        </View>
        <View className="self-end rounded-3xl bg-cyan-500 px-4 py-3">
          <Text className="text-slate-950">Doing great. How about you?</Text>
        </View>
        <View className="self-start rounded-3xl bg-slate-900 px-4 py-3">
          <Text className="text-slate-300">Ready for the meeting at 3pm.</Text>
        </View>
      </ScrollView>
      <View className="mt-2 rounded-3xl bg-slate-900 px-4 py-3">
        <TextInput
          className="h-12 rounded-2xl bg-slate-950 px-4 text-white"
          placeholder="Type a message"
          placeholderTextColor="#94a3b8"
          value={message}
          onChangeText={setMessage}
        />
      </View>
      <TouchableOpacity className="mt-4 rounded-3xl bg-cyan-500 px-6 py-4">
        <Text className="text-center text-base font-semibold text-slate-950">Send</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
