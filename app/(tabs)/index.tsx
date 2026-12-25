import { Link } from "expo-router";
import { Button, View } from "react-native";
import { bv } from "../../lib/bivrotha";

export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Link href="/listing/42">Listing 42</Link>
      <Link href="/listing/43">Listing 43</Link>
      <Button title="Track cta_clicked" onPress={() => void bv.track("cta_clicked", { place: "home" })} />
    </View>
  );
}
