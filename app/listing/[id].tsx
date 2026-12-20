import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

// One screen, `listing/[id]`, for every listing: the id is in the `path` attribute, not the name.
export default function Listing() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Listing {id}</Text>
    </View>
  );
}
