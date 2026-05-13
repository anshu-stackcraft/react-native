import { useState } from "react";
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddContactScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="mb-6 text-4xl font-bold text-white">Add contact</Text>
        <View className="space-y-4">
          <View className="rounded-3xl bg-slate-900 px-4 py-4">
            <Text className="mb-2 text-slate-300">Full name</Text>
            <TextInput
              className="h-12 rounded-2xl bg-slate-950 px-4 text-white"
              placeholder="Jane Doe"
              placeholderTextColor="#94a3b8"
              value={name}
              onChangeText={setName}
            />
          </View>
          <View className="rounded-3xl bg-slate-900 px-4 py-4">
            <Text className="mb-2 text-slate-300">Phone number</Text>
            <TextInput
              className="h-12 rounded-2xl bg-slate-950 px-4 text-white"
              placeholder="+1 202 555 0186"
              placeholderTextColor="#94a3b8"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
          <View className="rounded-3xl bg-slate-900 px-4 py-4">
            <Text className="mb-2 text-slate-300">Group</Text>
            <Text className="h-12 rounded-2xl bg-slate-950 px-4 leading-10 text-white">Family</Text>
          </View>
        </View>

        <TouchableOpacity className="mt-8 rounded-3xl bg-cyan-500 px-6 py-4">
          <Text className="text-center text-base font-semibold text-slate-950">Save contact</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
