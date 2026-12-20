import { useConsent } from "@bivrotha/react/client";
import { Button, Text, View } from "react-native";
import { answerConsent } from "../../lib/bivrotha";
import { registerPush } from "../../lib/push";

/** The consent screen: nothing is stored or sent before one of these is pressed. */
export default function Settings() {
  const state = useConsent();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text>Analytics: {state.analytics ?? "unknown"}</Text>
      <Text>Personalization: {state.personalization ?? "unknown"}</Text>
      <Button title="Analytics only" onPress={() => void answerConsent(["analytics"])} />
      <Button
        title="Analytics and personalization"
        onPress={() => void answerConsent(["analytics", "personalization"])}
      />
      <Button title="Decline everything" onPress={() => void answerConsent([])} />
      <Button title="Enable notifications" onPress={() => void registerPush()} />
    </View>
  );
}
