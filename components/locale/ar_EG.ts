import CalendarLocale from '../vc-picker/locale/ar_EG';
import TimePickerLocale from '../time-picker/locale/ar_EG';
import type { Locale } from './interface';

const typeTemplate = '${label} ليس ${type} صحيحًا';

const localeValues: Locale = {
  locale: 'ar-eg',
  Pagination: {
    items_per_page: '/ صفحة',
    jump_to: 'انتقل إلى',
    jump_to_confirm: 'تأكيد',
    page: '',
    prev_page: 'الصفحة السابقة',
    next_page: 'الصفحة التالية',
    prev_5: 'الخمسة السابقين',
    next_5: 'الخمسة التاليين',
    prev_3: 'الثلاثة السابقين',
    next_3: 'الثلاثة التاليين',
    page_size: 'حجم الصفحة',
  },
  DatePicker: {
    lang: {
      placeholder: 'اختيار التاريخ',
      rangePlaceholder: ['البداية', 'النهاية'],
      ...CalendarLocale,
    },
    timePickerLocale: {
      ...TimePickerLocale,
    },
  },
  TimePicker: {
    placeholder: 'اختيار الوقت',
  },
  Calendar: {
    ...CalendarLocale,
  },
  global: {
    placeholder: 'الرجاء الاختيار',
  },
  Table: {
    filterTitle: 'تصفية القائمة',
    filterConfirm: 'موافق',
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
    okText: 'موافق',
    cancelText: 'إلغاء',
    justOkText: 'موافق',
  },
  Popconfirm: {
    okText: 'موافق',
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
    uploading: 'جاري الرفع',
    removeFile: 'إزالة الملف',
    uploadError: 'مشكلة في الرفع',
    previewFile: 'معاينة الملف',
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
