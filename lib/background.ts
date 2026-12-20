// An OS background task that sends what the app queued while it was closed (DX-50). Imported from
// app/_layout.tsx so the task is defined before the app mounts; the OS runs it about every 15
// minutes at best. Debug it with Xcode's "Simulate Background Fetch" or `adb shell cmd jobscheduler run`.
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Bivrotha, backgroundFlush, type Purpose } from "@bivrotha/react-native";
import * as BackgroundTask from "expo-background-task";
import * as TaskManager from "expo-task-manager";
import { CONSENT_KEY } from "./bivrotha";

const TASK = "bivrotha-flush";

TaskManager.defineTask(TASK, async () => {
  try {
    // the same storage as the app: the task finds its queue and anonymous id
    const client = new Bivrotha({ propertyKey: "bvp_...", storage: AsyncStorage });
    const { pending } = await backgroundFlush(client, {
      // the app's own consent source, read now: a withdrawal since the events were queued purges them
      consent: async () => JSON.parse((await AsyncStorage.getItem(CONSENT_KEY)) ?? "[]") as Purpose[],
    });
    client.destroy();
    return pending > 0
      ? BackgroundTask.BackgroundTaskResult.Failed
      : BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export const registerFlushTask = () => BackgroundTask.registerTaskAsync(TASK, { minimumInterval: 15 });
