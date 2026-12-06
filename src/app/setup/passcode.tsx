import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function SetupPasscode() {
  return (
    <ScreenPlaceholder
      title="Mã bố mẹ"
      purpose="Bố mẹ tạo mã 4 số cho Lắng, rồi đặt cùng mã đó làm mật mã Thời gian sử dụng của Apple."
      step="Bước 5 và 7 · Mã bố mẹ (chỉ Cho con)"
      next={{ label: 'Xong', href: '/lang' }}
    />
  );
}
