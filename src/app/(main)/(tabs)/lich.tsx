import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function LichTab() {
  return (
    <ScreenPlaceholder
      title="Lịch"
      purpose="Tối đa 3 lịch với công tắc bật / tắt, giờ bắt đầu kế tiếp và “Thêm lịch”."
      step="Bước 9 · Lịch"
      next={{ label: 'Thêm lịch', href: '/lich/new' }}
    />
  );
}
