// First route. Step 7 sends a first open (no setup_done_at) to /setup/welcome instead.
import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/lang" />;
}
