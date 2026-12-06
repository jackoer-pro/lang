import { ScreenPlaceholder } from '@/ui/ScreenPlaceholder';

export default function SetupScreenTime() {
  return (
    <ScreenPlaceholder
      title="Thời gian sử dụng"
      purpose="Vì sao Lắng cần quyền Thời gian sử dụng. “Cho phép” mở hộp thoại của Apple, rồi xin quyền thông báo."
      step="Bước 7 · Cài đặt lần đầu (2/5)"
      next={{ label: 'Cho phép', href: '/setup/pair' }}
    />
  );
}
