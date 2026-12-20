import { useFlag } from "@bivrotha/react/client";
import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import { bv } from "../../lib/bivrotha";

export default function Home() {
  // "control" until the person grants personalization, then the variant the flag serves
  const hero = useFlag("home_hero", "control");
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text>Home hero: {hero}</Text>
      <Link href="/listing/42">Listing 42</Link>
      <Link href="/listing/43">Listing 43</Link>
      <Button title="Track cta_clicked" onPress={() => void bv.track("cta_clicked", { place: "home" })} />
    </View>
  );
}
