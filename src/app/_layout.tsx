import { LogBox } from "react-native";
import { Stack } from "expo-router";

LogBox.ignoreLogs(["Require cycle: node_modules/victory"]);

export default function RootLayout() {
  return <Stack />;
}
