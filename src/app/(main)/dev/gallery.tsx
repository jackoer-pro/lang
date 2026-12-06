// Development only (APP_FLOW › Screens): every component and state, for web-preview screenshots.
// Step 6 fills it. Release builds redirect away, so the route is unreachable there.
import { Redirect } from 'expo-router';

import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function Gallery() {
  if (!__DEV__) return <Redirect href="/lang" />;
  return (
    <ScreenPlaceholder
      title="Thư viện"
      purpose="Mọi thành phần và trạng thái trong FRONTEND_GUIDELINES, để chụp màn hình."
      step="Bước 6 · Thành phần"
    />
  );
}
