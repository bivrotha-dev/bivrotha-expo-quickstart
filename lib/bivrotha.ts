import AsyncStorage from "@react-native-async-storage/async-storage";
import { Bivrotha, type Purpose } from "@bivrotha/react-native";

/** Where this app keeps the person's answer. The SDK has its own storage; the app is the source of truth for consent. */
export const CONSENT_KEY = "app_consent";

/** The property's public key (bvp_...); the property must list the `native` origin. */
export const bv = new Bivrotha({ propertyKey: "bvp_...", storage: AsyncStorage });

export async function storedConsent(): Promise<Purpose[] | null> {
  const raw = await AsyncStorage.getItem(CONSENT_KEY);
  return raw ? (JSON.parse(raw) as Purpose[]) : null;
}

/** The consent screen's answer: remembered by the app, then handed to the SDK. */
export async function answerConsent(purposes: Purpose[]): Promise<void> {
  await AsyncStorage.setItem(CONSENT_KEY, JSON.stringify(purposes));
  await bv.setConsent(purposes);
}
