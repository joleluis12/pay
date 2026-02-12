import { Stack } from "expo-router";
import { StripeProvider } from "@stripe/stripe-react-native";

export default function RootLayout() {
  return (
    <StripeProvider
      publishableKey="pk_test_51SDyohHw5CcZWjzjbONxZZGk4eCpiwhb1yF9gM3PRZVXdpVH3k3Tz4G3qjSAzHkixh7rdgiAyeVeNA9Rq08kpPaa00gLgtpIM3"
      urlScheme="googlepayexpo"
    >
      <Stack screenOptions={{ headerShown: false }} />
    </StripeProvider>
  );
}
