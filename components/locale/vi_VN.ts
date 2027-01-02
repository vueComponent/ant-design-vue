import Pagination from '../vc-pagination/locale/vi_VN';
import DatePicker from '../date-picker/locale/vi_VN';
import TimePicker from '../time-picker/locale/vi_VN';
import Calendar from '../calendar/locale/vi_VN';
import type { Locale } from '../locale-provider';

const localeValues: Locale = {
  locale: 'vi',
  Pagination,
  DatePicker,
  TimePicker,
  Calendar,
  Table: {
    filterTitle: 'Bộ lọc',
    filterConfirm: 'OK',
    filterReset: 'Đặt lại',
    filterEmptyText: 'Không có bộ lọc',
    filterCheckall: 'Chọn tất cả các mục',
    filterSearchPlaceholder: 'Tìm trong bộ lọc',
    emptyText: 'Không có dữ liệu',
    selectAll: 'Chọn tất cả trên trang này',
    selectInvert: 'Đảo ngược lựa chọn trên trang này',
    selectNone: 'Bỏ chọn tất cả',
    selectionAll: 'Chọn tất cả dữ liệu',
    sortTitle: 'Sắp xếp',
    expand: 'Mở rộng hàng',
    collapse: 'Thu gọn hàng',
    triggerDesc: 'Nhấn để sắp xếp giảm dần',
    triggerAsc: 'Nhấn để sắp xếp tăng dần',
    cancelSort: 'Nhấn để hủy sắp xếp',
  },
  Modal: {
    okText: 'OK',
    cancelText: 'Huỷ',
    justOkText: 'OK',
  },
  Popconfirm: {
    okText: 'OK',
    cancelText: 'Huỷ',
  },
  Transfer: {
    searchPlaceholder: 'Tìm ở đây',
    itemUnit: 'mục',
    itemsUnit: 'mục',
  },
  Upload: {
    uploading: 'Đang tải lên...',
    removeFile: 'Gỡ bỏ tập tin',
    uploadError: 'Lỗi tải lên',
    previewFile: 'Xem thử tập tin',
    downloadFile: 'Tải tập tin',
  },
  Empty: {
    description: 'Trống',
  },
};

export default localeValues;
