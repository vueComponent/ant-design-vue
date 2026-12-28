/* eslint-disable no-template-curly-in-string */
import Pagination from '../vc-pagination/locale/ar_EG';
import DatePicker from '../date-picker/locale/ar_EG';
import TimePicker from '../time-picker/locale/ar_EG';
import Calendar from '../calendar/locale/ar_EG';
import type { Locale } from '../locale-provider';

const typeTemplate = 'ليس ${label} من نوع ${type} صالحًا';

const localeValues: Locale = {
  locale: 'ar',
  Pagination,
  DatePicker,
  TimePicker,
  Calendar,
  global: {
    placeholder: 'يرجى التحديد',
  },
  Table: {
    filterTitle: 'الفلاتر',
    filterConfirm: 'تأكيد',
    filterReset: 'إعادة ضبط',
    filterEmptyText: 'لا توجد فلاتر',
    filterCheckall: 'تحديد كل العناصر',
    filterSearchPlaceholder: 'البحث في الفلاتر',
    emptyText: 'لا توجد بيانات',
    selectAll: 'تحديد الصفحة الحالية',
    selectInvert: 'عكس تحديد الصفحة الحالية',
    selectNone: 'إلغاء تحديد كل البيانات',
    selectionAll: 'حدد جميع البيانات',
    sortTitle: 'الفرز',
    expand: 'توسيع الصف',
    collapse: 'طي الصف',
    triggerDesc: 'انقر للفرز تنازليًا',
    triggerAsc: 'انقر للفرز تصاعديًا',
    cancelSort: 'انقر لإلغاء الفرز',
  },
  Tour: {
    Next: 'التالي',
    Previous: 'السابق',
    Finish: 'إنهاء',
  },
  Modal: {
    okText: 'تأكيد',
    cancelText: 'إلغاء',
    justOkText: 'تأكيد',
  },
  Popconfirm: {
    okText: 'تأكيد',
    cancelText: 'إلغاء',
  },
  Transfer: {
    titles: ['', ''],
    searchPlaceholder: 'ابحث هنا',
    itemUnit: 'عنصر',
    itemsUnit: 'عناصر',
    remove: 'إزالة',
    selectCurrent: 'تحديد الصفحة الحالية',
    removeCurrent: 'إزالة الصفحة الحالية',
    selectAll: 'تحديد كل البيانات',
    removeAll: 'إزالة كل البيانات',
    selectInvert: 'عكس تحديد الصفحة الحالية',
  },
  Upload: {
    uploading: 'جاري الرفع...',
    removeFile: 'احذف الملف',
    uploadError: 'مشكلة في الرفع',
    previewFile: 'استعرض الملف',
    downloadFile: 'تحميل الملف',
  },
  Empty: {
    description: 'لا توجد بيانات',
  },
  Icon: {
    icon: 'أيقونة',
  },
  Text: {
    edit: 'تعديل',
    copy: 'نسخ',
    copied: 'تم النسخ',
    expand: 'توسيع',
  },
  PageHeader: {
    back: 'عودة',
  },
  Form: {
    optional: '(اختياري)',
    defaultValidateMessages: {
      default: 'خطأ في حقل الإدخال ${label}',
      required: 'يرجى إدخال ${label}',
      enum: '${label} يجب أن يكون واحدًا من [${enum}]',
      whitespace: '${label} لا يمكن أن يكون حرفًا فارغًا',
      date: {
        format: '${label} تنسيق التاريخ غير صحيح',
        parse: '${label} لا يمكن تحويله إلى تاريخ',
        invalid: 'تاريخ ${label} غير صحيح',
      },
      types: {
        string: typeTemplate,
        method: typeTemplate,
        array: typeTemplate,
        object: typeTemplate,
        number: typeTemplate,
        date: typeTemplate,
        boolean: typeTemplate,
        integer: typeTemplate,
        float: typeTemplate,
        regexp: typeTemplate,
        email: typeTemplate,
        url: typeTemplate,
        hex: typeTemplate,
      },
      string: {
        len: 'يجب أن يكون ${label} بطول ${len} حرفًا',
        min: 'يجب أن يكون ${label} على الأقل ${min} حرفًا',
        max: 'يجب ألا يزيد ${label} عن ${max} حرفًا',
        range: 'يجب أن يكون ${label} بين ${min} و${max} حرفًا',
      },
      number: {
        len: 'يجب أن يساوي ${label} القيمة ${len}',
        min: 'يجب أن يكون ${label} على الأقل ${min}',
        max: 'يجب ألا يزيد ${label} عن ${max}',
        range: 'يجب أن يكون ${label} بين ${min} و${max}',
      },
      array: {
        len: 'يجب أن يحتوي ${label} على ${len} عنصرًا',
        min: 'يجب أن يحتوي ${label} على الأقل على ${min} عنصرًا',
        max: 'يجب أن يحتوي ${label} على الأكثر على ${max} عنصرًا',
        range: 'يجب أن يحتوي ${label} على ما بين ${min} و${max} عنصرًا',
      },
      pattern: {
        mismatch: 'لا يتطابق ${label} مع ${pattern}',
      },
    },
  },
  Image: {
    preview: 'معاينة',
  },
  QRCode: {
    expired: 'انتهت صلاحية رمز الاستجابة السريعة',
    refresh: 'تحديث',
    scanned: 'تم المسح',
  },
};

export default localeValues;
