import { Link } from 'expo-router';
import { Text } from 'react-native';

import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';
import { color, maxFontScale, type } from '@/ui/tokens';

export default function CaiDatTab() {
  return (
    <ScreenPlaceholder
      title="Cài đặt"
      purpose="Chìa Lắng, mã bố mẹ (Nhà), mục tiêu mỗi ngày, Tôi / Con, số lần mở khẩn cấp, hướng dẫn và hỗ trợ qua Zalo."
      step="Bước 12 · Cài đặt, Nhà và hướng dẫn">
      {__DEV__ && (
        // Development builds only: the way into the iPhone test screen (plan step 2).
        <Link href="/dev/spike" style={[type.row, { color: color.ink }]}>
          <Text maxFontSizeMultiplier={maxFontScale}>Màn thử iPhone (bản phát triển)</Text>
        </Link>
      )}
    </ScreenPlaceholder>
  );
}
