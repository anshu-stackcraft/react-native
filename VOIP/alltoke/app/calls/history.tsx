import { FlatList, SafeAreaView, Text, View } from "react-native";

const history = [
  { id: "1", name: "Alice Johnson", detail: "Incoming • 00:04" },
  { id: "2", name: "Robert Smith", detail: "Outgoing • 01:12" },
  { id: "3", name: "Michael Brown", detail: "Missed" },
  { id: "4", name: "Emma Davis", detail: "Incoming • 00:28" },
];

export default function CallHistoryScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950 px-6 py-8">
      <Text className="mb-6 text-4xl font-bold text-white">Call history</Text>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        className="space-y-3"
        renderItem={({ item }) => (
          <View className="rounded-3xl bg-slate-900 px-5 py-4">
            <Text className="text-base font-semibold text-white">{item.name}</Text>
            <Text className="mt-1 text-slate-400">{item.detail}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
