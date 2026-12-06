import { useLocalSearchParams } from 'expo-router';

import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function ScheduleEditor() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <ScreenPlaceholder
      sheet
      title={id === 'new' ? 'Lịch mới' : 'Sửa lịch'}
      purpose="Tên, các ngày, giờ bắt đầu, giờ kết thúc; Lưu, Hủy, Xóa lịch."
      step="Bước 9 · Lịch"
    />
  );
}
