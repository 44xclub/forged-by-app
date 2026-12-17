import AsyncStorage from '@react-native-async-storage/async-storage';

// The single place the app reads and writes its saved data.
// Today it is the phone's own storage. To move to a database later,
// write another class with the same two methods and swap it in below.
export interface Repo {
  load<T>(key: string): Promise<T | null>;
  save<T>(key: string, value: T): Promise<void>;
}

class LocalRepo implements Repo {
  async load<T>(key: string) {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
  async save<T>(key: string, value: T) {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or unavailable: keep running on in-memory state.
    }
  }
}

export const repo: Repo = new LocalRepo();
