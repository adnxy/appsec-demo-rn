import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveSession(token: string): Promise<void> {
  await AsyncStorage.setItem("token", token);
}

export async function getSession(): Promise<string | null> {
  return AsyncStorage.getItem("token");
}

export async function clearSession(): Promise<void> {
  await AsyncStorage.removeItem("token");
}
