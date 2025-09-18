import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from '../component/Header';

// Helper: lấy combobox <select> ngôn ngữ
function getLanguageSelect() {
  // bạn chưa đặt aria-label, nên dùng role combobox
  return screen.getByRole('combobox');
}

describe('Header', () => {
  test('hiển thị title i18n mặc định (vi hoặc en fallback)', () => {
    render(<Header />);
    
    // Tùy fallbackLng của i18n, kiểm tra 1 trong 2 ngôn ngữ
    expect(screen.getByText(/Ứng dụng|My App/i)).toBeInTheDocument();
  });

  test('đổi ngôn ngữ sang English và title đổi theo', async () => {
    render(<Header />);

    const select = getLanguageSelect();
    await userEvent.selectOptions(select, 'en');

    // Sau khi changeLanguage('en'), title sẽ là "My App"
    expect(await screen.findByText('My App')).toBeInTheDocument();
  });

  test('toggle theme: thêm/xóa class "dark" trên <html>', async () => {
    // đảm bảo trạng thái đầu biết rõ (light)
    document.documentElement.classList.remove('dark');

    render(<Header />);
    const btn = screen.getByRole('button'); // nút toggle theme

    // Click 1: bật dark
    await userEvent.click(btn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Click 2: tắt dark
    await userEvent.click(btn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  test('đổi ngôn ngữ cập nhật <html lang="...">', async () => {
    render(<Header />);
    const select = getLanguageSelect();

    await userEvent.selectOptions(select, 'vi');
    expect(document.documentElement.getAttribute('lang')).toBe('vi');

    await userEvent.selectOptions(select, 'en');
    expect(document.documentElement.getAttribute('lang')).toBe('en');
  });
});
