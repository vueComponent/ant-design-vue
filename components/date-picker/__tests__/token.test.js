import { mount } from '@vue/test-utils';
import { TinyColor } from '@ctrl/tinycolor';
import ConfigProvider from '../../config-provider';
import DatePicker from '..';
import { initPickerPanelToken } from '../style';

const { RangePicker } = DatePicker;

function getInjectedStylesText() {
  return Array.from(document.querySelectorAll('style'))
    .map(el => el.textContent || '')
    .join('\n');
}

describe('DatePicker component tokens', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.head.querySelectorAll('style').forEach(el => el.remove());
  });

  it('uses cellHoverWithRangeBg override when provided and falls back to derived colorPrimary tint', () => {
    const baseToken = {
      componentCls: '.ant-picker',
      controlHeightLG: 40,
      controlHeightSM: 24,
      colorPrimary: '#536dfe',
      paddingXXS: 4,
    };

    const withOverride = initPickerPanelToken({
      ...baseToken,
      cellHoverWithRangeBg: '#cfdbff',
    });
    expect(withOverride.pickerBasicCellHoverWithRangeColor).toBe('#cfdbff');

    const withDefault = initPickerPanelToken(baseToken);
    expect(withDefault.pickerBasicCellHoverWithRangeColor).toBe(
      new TinyColor('#536dfe').lighten(35).toHexString(),
    );
  });

  it('injects custom cellHoverWithRangeBg via ConfigProvider into RangePicker styles', () => {
    const wrapper = mount({
      render() {
        return (
          <ConfigProvider
            theme={{
              token: { colorPrimary: '#536dfe' },
              components: {
                DatePicker: {
                  cellHoverWithRangeBg: '#cfdbff',
                },
              },
            }}
          >
            <RangePicker open />
          </ConfigProvider>
        );
      },
    });

    const css = getInjectedStylesText();
    expect(css).toContain('ant-picker-cell-range-hover');
    expect(css.toLowerCase()).toMatch(/cfdbff|rgb\(207,\s*219,\s*255\)/);

    wrapper.unmount();
  });
});
