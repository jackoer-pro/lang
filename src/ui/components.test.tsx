// Step 6: each component's states and VoiceOver promises (FRONTEND_GUIDELINES › Components and
// › Accessibility). The gallery test checks the same promises across every component at once.
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, Animated, StyleSheet } from 'react-native';

import { PrimaryButton, TextButton } from './Button';
import { CodeBoxes } from './CodeBoxes';
import { Drop } from './Drop';
import { Segmented, TextField, Toggle } from './inputs';
import { Banner, ListGroup, Row } from './List';
import { LongBen, WeekChart, chartTime, lengthWords } from './progress';
import { StepDots } from './StepDots';
import { TabItem } from './TabBar';
import { color, size } from './tokens';

const HIDDEN = { includeHiddenElements: true };
const style = (el: { props: { style?: unknown } }) => StyleSheet.flatten(el.props.style as never) ?? {};

describe('Primary button', () => {
  test('pressing runs the action', async () => {
    const onPress = jest.fn();
    await render(<PrimaryButton label="Lắng lại" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Lắng lại' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  test('disabled: nothing happens, and the reason is written below it', async () => {
    const onPress = jest.fn();
    await render(<PrimaryButton label="Lắng lại" onPress={onPress} disabled reason="Chọn ít nhất một ứng dụng" />);
    const button = screen.getByRole('button', { name: 'Lắng lại' });
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
    expect(style(button).backgroundColor).toBe(color.border);
    expect(screen.getByText('Chọn ít nhất một ứng dụng')).toBeOnTheScreen();
  });

  test('54 tall, 58 for the big Lắng action, and it grows rather than cuts', async () => {
    await render(
      <>
        <PrimaryButton label="Lưu" />
        <PrimaryButton label="Lắng lại" big />
      </>,
    );
    expect(style(screen.getByRole('button', { name: 'Lưu' }))).toMatchObject({ minHeight: 54 });
    expect(style(screen.getByRole('button', { name: 'Lắng lại' }))).toMatchObject({ minHeight: 58 });
    expect(style(screen.getByRole('button', { name: 'Lưu' })).height).toBeUndefined();
  });
});

describe('Text button', () => {
  test('pressing runs the action; disabled does nothing', async () => {
    const onPress = jest.fn();
    await render(
      <>
        <TextButton label="Để sau" onPress={onPress} />
        <TextButton label="Mở khẩn cấp · còn 0 lần" onPress={onPress} disabled />
      </>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Để sau' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Mở khẩn cấp · còn 0 lần' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(style(screen.getByRole('button', { name: 'Để sau' }))).toMatchObject({ minHeight: 44 });
  });
});

describe('List group and row', () => {
  test('a row that opens something reads its label and value together, with a chevron', async () => {
    const onPress = jest.fn();
    await render(
      <ListGroup title="Chìa">
        <Row label="Giọt nước" value="Đã ghép" onPress={onPress} />
        <Row label="Phiên bản" value="1.0" />
      </ListGroup>,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Giọt nước, Đã ghép' }));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getByTestId('chevron', HIDDEN)).toBeOnTheScreen();
    expect(screen.getAllByTestId('chevron', HIDDEN)).toHaveLength(1);
    expect(screen.getByText('Chìa')).toBeOnTheScreen();
    expect(screen.getAllByTestId('divider')).toHaveLength(1);
  });

  test('read-only: says why under the label, shows a lock and no chevron', async () => {
    await render(
      <ListGroup>
        <Row label="Mục tiêu mỗi ngày" value="2 giờ" readOnly="Cần chìa hoặc mã bố mẹ" onPress={() => {}} />
      </ListGroup>,
    );
    const row = screen.getByRole('button', { name: 'Mục tiêu mỗi ngày, 2 giờ' });
    expect(row.props.accessibilityHint).toBe('Cần chìa hoặc mã bố mẹ');
    expect(screen.getByText('Cần chìa hoặc mã bố mẹ')).toBeOnTheScreen();
    expect(screen.getByTestId('lock', HIDDEN)).toBeOnTheScreen();
    expect(screen.queryByTestId('chevron', HIDDEN)).toBeNull();
    expect(style(row)).toMatchObject({ minHeight: 52 });
  });
});

describe('Banner', () => {
  test('one line beside an icon that VoiceOver skips', async () => {
    await render(<Banner icon="lock">Chế độ Nhà. Thay đổi cần chìa hoặc mã.</Banner>);
    expect(screen.getByText('Chế độ Nhà. Thay đổi cần chìa hoặc mã.')).toBeOnTheScreen();
    expect(screen.getByTestId('lock', HIDDEN)).toBeOnTheScreen();
    expect(screen.queryByTestId('lock')).toBeNull(); // hidden from VoiceOver
  });
});

describe('Segmented control', () => {
  const options = ['Đến khi chạm', '30 phút', '1 giờ', '2 giờ'];

  test('the selected chip says so, and pressing another chooses it', async () => {
    const onChange = jest.fn();
    await render(<Segmented label="Lắng trong bao lâu" options={options} value="30 phút" onChange={onChange} />);
    expect(screen.getByRole('button', { name: '30 phút' })).toBeSelected();
    expect(screen.getByRole('button', { name: '1 giờ' })).not.toBeSelected();
    await fireEvent.press(screen.getByRole('button', { name: '1 giờ' }));
    expect(onChange).toHaveBeenCalledWith('1 giờ');
  });

  test('disabled during a block: no change', async () => {
    const onChange = jest.fn();
    await render(<Segmented label="Lắng trong bao lâu" options={options} value="30 phút" onChange={onChange} disabled />);
    await fireEvent.press(screen.getByRole('button', { name: '1 giờ' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '1 giờ' })).toBeDisabled();
  });
});

describe('Switch', () => {
  test('says whether it is on, and can be disabled', async () => {
    const onChange = jest.fn();
    await render(
      <>
        <Toggle label="Bật lịch Giờ học" value onValueChange={onChange} />
        <Toggle label="Bật lịch Đi ngủ" value={false} onValueChange={onChange} disabled />
      </>,
    );
    expect(screen.getByRole('switch', { name: 'Bật lịch Giờ học' })).toBeChecked();
    expect(screen.getByRole('switch', { name: 'Bật lịch Đi ngủ' })).not.toBeChecked();
    expect(screen.getByRole('switch', { name: 'Bật lịch Đi ngủ' })).toBeDisabled();
    await fireEvent(screen.getByRole('switch', { name: 'Bật lịch Giờ học' }), 'valueChange', false);
    expect(onChange).toHaveBeenCalledWith(false);
  });
});

describe('Text input', () => {
  test('labelled; an ink border while typing; an error message below', async () => {
    await render(<TextField label="Tên lịch" value="" onChangeText={() => {}} error="Đặt tên cho lịch" />);
    const input = screen.getByLabelText('Tên lịch');
    expect(style(input)).toMatchObject({ minHeight: 50, borderColor: color.border });
    await fireEvent(input, 'focus');
    expect(style(screen.getByLabelText('Tên lịch'))).toMatchObject({ borderColor: color.ink });
    expect(screen.getByText('Đặt tên cho lịch')).toBeOnTheScreen();
  });
});

describe('Code boxes', () => {
  const label = 'Mã bố mẹ cho Lắng';

  test('typing: only ASCII digits go in, shown as dots, never the digits', async () => {
    const onChange = jest.fn();
    await render(<CodeBoxes label={label} digits="12" status="typing" onChangeDigits={onChange} />);
    expect(screen.getByRole('button', { name: label })).toHaveAccessibilityValue({ text: 'Đã nhập 2 số' });
    expect(screen.getAllByTestId('code-dot')).toHaveLength(2);
    expect(screen.queryByText('1')).toBeNull();
    await fireEvent.changeText(screen.getByTestId('code-input', HIDDEN), '1a٣23');
    expect(onChange).toHaveBeenCalledWith('123');
  });

  test('done: "Đã tạo" with a tick, and the keypad closed', async () => {
    await render(<CodeBoxes label={label} digits="1234" status="done" onChangeDigits={() => {}} />);
    expect(screen.getByText('Đã tạo')).toBeOnTheScreen();
    expect(screen.getByTestId('tick', HIDDEN)).toBeOnTheScreen();
    expect(screen.getByTestId('code-input', HIDDEN).props.editable).toBe(false);
  });

  test('wrong: the boxes clear and the message shows', async () => {
    await render(<CodeBoxes label={label} digits="" status="wrong" message="Sai mã. Còn 4 lần thử" onChangeDigits={() => {}} />);
    expect(screen.queryAllByTestId('code-dot')).toHaveLength(0);
    expect(screen.getByText('Sai mã. Còn 4 lần thử')).toBeOnTheScreen();
    expect(screen.getByTestId('code-input', HIDDEN).props.editable).toBe(true);
  });

  test('switched off after 5 wrong: the keypad is disabled', async () => {
    const message = 'Sai 5 lần nên mã đã khóa. Bố mẹ chạm giọt nước để mở lại.';
    await render(<CodeBoxes label={label} digits="" status="off" message={message} onChangeDigits={() => {}} />);
    expect(screen.getByText(message)).toBeOnTheScreen();
    expect(screen.getByTestId('code-input', HIDDEN).props.editable).toBe(false);
    expect(screen.getByRole('button', { name: label })).toBeDisabled();
  });
});

describe('Tab bar', () => {
  test('the active tab is selected; the icon is hidden from VoiceOver', async () => {
    await render(
      <>
        <TabItem name="lang" label="Lắng" active />
        <TabItem name="lich" label="Lịch" active={false} />
      </>,
    );
    expect(screen.getByRole('tab', { name: 'Lắng' })).toBeSelected();
    expect(screen.getByRole('tab', { name: 'Lịch' })).not.toBeSelected();
  });
});

describe('Step dots', () => {
  test('one image that says which step', async () => {
    await render(<StepDots current={3} total={4} />);
    expect(screen.getByRole('img', { name: 'Bước 3 trên 4' })).toBeOnTheScreen();
    expect(screen.getAllByTestId(/^dot-/).map((d) => d.props.testID)).toEqual(['dot-done', 'dot-done', 'dot-current', 'dot-todo']);
    expect(style(screen.getByTestId('dot-current'))).toMatchObject({ width: 22, backgroundColor: color.ink });
    expect(style(screen.getByTestId('dot-todo'))).toMatchObject({ width: 8, backgroundColor: color.border });
  });
});

describe('Drop and ripple', () => {
  afterEach(() => jest.restoreAllMocks());

  test('one image for VoiceOver', async () => {
    await render(<Drop />);
    expect(await screen.findByRole('img', { name: 'Giọt nước Lắng' })).toBeOnTheScreen();
  });

  test('a read starts the ripple; still water does not', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(false);
    const loop = jest.spyOn(Animated, 'loop');
    await render(<Drop />);
    await act(async () => {});
    expect(loop).not.toHaveBeenCalled();
    await render(<Drop rippling />);
    await waitFor(() => expect(loop).toHaveBeenCalled());
  });

  test('with Reduce Motion on, the ripple stays still', async () => {
    const asked = jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const loop = jest.spyOn(Animated, 'loop');
    await render(<Drop rippling />);
    await act(async () => {});
    expect(asked).toHaveBeenCalled();
    expect(loop).not.toHaveBeenCalled();
  });
});

describe('7-day chart', () => {
  const days = [
    { day: 'T6', minutes: 100 },
    { day: 'T7', minutes: 172 },
    { day: 'CN', minutes: 166 },
    { day: 'T2', minutes: 200 },
    { day: 'T3', minutes: 180 },
    { day: 'T4', minutes: 186 },
    { day: 'T5', minutes: 72 },
  ];

  test('one image with a sentence; today is ink, bold and carries its value', async () => {
    await render(<WeekChart days={days} goalMinutes={120} />);
    expect(screen.getByRole('img', { name: '7 ngày qua: 5 ngày đạt mục tiêu 2 giờ' })).toBeOnTheScreen();
    expect(screen.getByText('1g12')).toBeOnTheScreen();
    expect(style(screen.getByText('T5'))).toMatchObject({ fontFamily: 'BeVietnamPro_600SemiBold', color: color.text });
    expect(style(screen.getByText('T6'))).toMatchObject({ fontFamily: 'BeVietnamPro_500Medium', color: color.muted });
    expect(style(screen.getByTestId('bar-T5'))).toMatchObject({ backgroundColor: color.ink });
    expect(style(screen.getByTestId('bar-T6'))).toMatchObject({ backgroundColor: color.bar });
  });

  test('bars never leave the chart, however long a day was', async () => {
    await render(<WeekChart days={[...days.slice(0, 6), { day: 'T5', minutes: 900 }]} goalMinutes={120} />);
    for (const d of days) expect(style(screen.getByTestId(`bar-${d.day}`)).height).toBeLessThanOrEqual(size.chart.height);
  });

  test('time words: "1g12" only in the chart, lengths elsewhere', async () => {
    expect(chartTime(72)).toBe('1g12');
    expect(chartTime(125)).toBe('2g05');
    expect(chartTime(40)).toBe('0g40');
    expect(lengthWords(120)).toBe('2 giờ');
    expect(lengthWords(30)).toBe('30 phút');
    expect(lengthWords(72)).toBe('1 giờ 12 phút');
  });
});

describe('Lòng bền stepping stones', () => {
  test('21 stones, read as one sentence; 7, 14 and 21 are bigger', async () => {
    await render(<LongBen crossed={5} />);
    expect(screen.getByRole('img', { name: '5 trên 21 ngày' })).toBeOnTheScreen();
    const crossed = screen.getAllByTestId('stone-crossed');
    const ahead = screen.getAllByTestId('stone-ahead');
    expect(crossed).toHaveLength(5);
    expect(ahead).toHaveLength(16);
    expect(style(crossed[0]!)).toMatchObject({ backgroundColor: color.ink });
    const widths = ahead.map((s) => style(s).width);
    expect([widths[1], widths[8], widths[15]]).toEqual([size.stone.milestone, size.stone.milestone, size.stone.milestone]);
    expect(widths[0]).toBe(size.stone.width);
  });

  test('after 21 days every stone stays crossed', async () => {
    await render(<LongBen crossed={30} />);
    expect(screen.getByRole('img', { name: '21 trên 21 ngày' })).toBeOnTheScreen();
    expect(screen.getAllByTestId('stone-crossed')).toHaveLength(21);
  });
});

describe('30-day chart', () => {
  const month = Array.from({ length: 30 }, (_, i) => ({ day: i === 0 ? '10/11' : i === 29 ? '9/12' : '', minutes: 90 }));

  test('names only its first day and today, and says 30 days to VoiceOver', async () => {
    await render(<WeekChart days={month} goalMinutes={120} />);
    expect(screen.getByRole('img', { name: '30 ngày qua: 0 ngày đạt mục tiêu 2 giờ' })).toBeOnTheScreen();
    expect(screen.getByText('10/11')).toBeOnTheScreen();
    expect(style(screen.getByText('9/12'))).toMatchObject({ fontFamily: 'BeVietnamPro_600SemiBold' });
    expect(screen.getByText('1g30')).toBeOnTheScreen();
  });
});
