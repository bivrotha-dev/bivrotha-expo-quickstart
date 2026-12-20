import { setPushToken } from "@bivrotha/react-native";
import * as Notifications from "expo-notifications";
import { bv } from "./bivrotha";

/**
 * Registers this install's push token on the person's profile (it is stored, masked, with the other
 * contact details). Only after the person allowed notifications; nothing is sent without messaging consent.
 */
export async function registerPush(): Promise<void> {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") return;
  const { data } = await Notifications.getExpoPushTokenAsync();
  await setPushToken(bv, data, "expo");
}
