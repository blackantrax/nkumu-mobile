import { Stack } from 'expo-router';
import { COLORS } from '../../src/constants/colors';

export default function AuthLayout() {
  return (
    <Stack id="nkumu-auth" screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.bg } }} />
  );
}
