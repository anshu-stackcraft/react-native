import { useState } from "react";
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";

const countries = [
  { name: "United States", prefix: "+1" },
  { name: "United Kingdom", prefix: "+44" },
  { name: "Canada", prefix: "+1" },
];

export default function BuyNumberScreen() {
  const [selected, setSelected] = useState("United States");

  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="mb-4 text-4xl font-bold text-white">Buy virtual number</Text>
      <ScrollView className="space-y-4">
        <View className="rounded-3xl bg-slate-900 px-5 py-4">
          <Text className="text-slate-300">Select country</Text>
          {countries.map((country) => (
            <TouchableOpacity
              key={country.name}
              className={`mt-3 rounded-3xl px-4 py-3 ${selected === country.name ? "bg-cyan-500" : "bg-slate-950"}`} 
              onPress={() => setSelected(country.name)}
            >
              <Text className={`${selected === country.name ? "text-slate-950" : "text-slate-300"}`}>{country.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="rounded-3xl bg-slate-900 px-5 py-4">
          <Text className="text-slate-300">Choose number</Text>
          <Text className="mt-3 text-lg font-semibold text-white">{selected} number available</Text>
          <Text className="mt-1 text-slate-400">+1 202 555 0186</Text>
        </View>
      </ScrollView>
      <TouchableOpacity className="mt-6 rounded-3xl bg-cyan-500 px-6 py-4">
        <Text className="text-center text-base font-semibold text-slate-950">Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
