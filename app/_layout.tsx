import NetInfo from "@react-native-community/netinfo";
import { BivrothaProvider, useScreenTracking } from "@bivrotha/react/client";
import { attachLifecycle, type LinkingLike } from "@bivrotha/react-native";
import { Slot, usePathname, useSegments } from "expo-router";
import { useEffect } from "react";
import { AppState, Linking } from "react-native";
import { bv, storedConsent } from "../lib/bivrotha";
import { registerFlushTask } from "../lib/background";

/** Screen views by route pattern: `(tabs)/index`, `listing/[id]` with the path as an attribute. */
function ScreenTracking() {
  useScreenTracking(usePathname(), useSegments());
  return null;
}

export default function RootLayout() {
  useEffect(() => {
    // app_opened, app_backgrounded (+ flush), deep_link_opened, and offline-aware sending
    // @bivrotha/react-native 0.5.0 types getInitialURL without the `undefined` React Native 0.88 declares.
    const off = attachLifecycle(bv, { AppState, Linking: Linking as LinkingLike, NetInfo });
    // the answer the person gave in an earlier run
    void storedConsent().then((purposes) => purposes && bv.setConsent(purposes));
    void registerFlushTask().catch(() => {}); // not available in Expo Go on every platform
    return off;
  }, []);

  return (
    <BivrothaProvider client={bv}>
      <ScreenTracking />
      <Slot />
    </BivrothaProvider>
  );
}
