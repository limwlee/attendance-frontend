import { Redirect } from "expo-router";
import { useAuth } from "./_layout";

export default function Index() {
  const { token } = useAuth();

  return <Redirect href={token ? "/attendance" : "/login"} />;
}
