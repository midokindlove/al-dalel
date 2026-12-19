export type Lang = 'ar' | 'en';

const translations = {
  ar: {
    brand: 'الدليل',
    tagline: 'دليلك لعالم MTA:SA — أوامر ومودات وخرائط وأكثر',
    home: 'الرئيسية', commands: 'الأوامر', intros: 'صور الانترو', mods: 'المودات',
    skins: 'السكنات', maps: 'الخرائط', objects: 'الأجسام', images: 'الصور',
    scripts: 'السكريبتات', vehicles: 'المركبات', search: 'بحث',
    add: 'أضف محتوى', browse: 'تصفح الفئات', trending: 'الأوامر الرائجة',
    latest: 'أضيف حديثاً', downloads: 'الأكثر تحميلاً', contributors: 'أفضل المساهمين',
    searchPlaceholder: 'ابحث عن أمر أو مود أو خريطة...', commandSubtitle: 'أوامر MTA:SA مع شرحها وأمثلتها',
    category: 'الفئة', all: 'الكل', copy: 'نسخ الأمر', copied: 'تم النسخ!',
    syntax: 'الصيغة', example: 'مثال', permission: 'الصلاحية', tags: 'الوسوم',
    description: 'الوصف', noResults: 'لا توجد نتائج', noResultsHint: 'جرّب تغيير الفلاتر أو كلمة البحث',
    details: 'التفاصيل', downloadsLabel: 'تحميل', views: 'مشاهدة', author: 'المساهم',
    downloadLinks: 'روابط التحميل', externalNotice: 'روابط خارجية؛ تحقق من المصدر قبل التنزيل.',
    submit: 'إرسال للمراجعة', titleAr: 'العنوان بالعربية', titleEn: 'العنوان بالإنجليزية',
    itemType: 'نوع المحتوى', imageUrl: 'رابط صورة', downloadUrl: 'رابط التحميل',
    save: 'إرسال المحتوى', pending: 'تم استلام المحتوى وسيظهر بعد مراجعته.',
    footer: 'مشروع مجتمعي للاعبي MTA:SA، غير تابع لـ Rockstar Games أو Multi Theft Auto.',
    notFound: 'الصفحة غير موجودة', backHome: 'العودة للرئيسية',
  },
  en: {
    brand: 'AL DALEL',
    tagline: 'Your guide to MTA:SA — commands, mods, maps and more',
    home: 'Home', commands: 'Commands', intros: 'Intro Images', mods: 'Mods',
    skins: 'Skins', maps: 'Maps', objects: 'Objects', images: 'Images',
    scripts: 'Scripts', vehicles: 'Vehicles', search: 'Search',
    add: 'Add content', browse: 'Browse categories', trending: 'Trending commands',
    latest: 'Newly added', downloads: 'Most downloaded', contributors: 'Top contributors',
    searchPlaceholder: 'Search commands, mods, maps...', commandSubtitle: 'MTA:SA commands with descriptions and examples',
    category: 'Category', all: 'All', copy: 'Copy command', copied: 'Copied!',
    syntax: 'Syntax', example: 'Example', permission: 'Permission', tags: 'Tags',
    description: 'Description', noResults: 'No results found', noResultsHint: 'Try changing your filters or search term',
    details: 'Details', downloadsLabel: 'Downloads', views: 'Views', author: 'Contributor',
    downloadLinks: 'Download links', externalNotice: 'Links are external; verify the source before downloading.',
    submit: 'Submit for review', titleAr: 'Title in Arabic', titleEn: 'Title in English',
    itemType: 'Content type', imageUrl: 'Image URL', downloadUrl: 'Download URL',
    save: 'Submit content', pending: 'Your submission was received and will appear after review.',
    footer: 'A community project for MTA:SA players. Not affiliated with Rockstar Games or Multi Theft Auto.',
    notFound: 'Page not found', backHome: 'Back to home',
  },
} as const;

export type Dictionary = (typeof translations)[Lang];
export function getDict(lang: Lang): Dictionary { return translations[lang]; }
export function isLang(value: string): value is Lang { return value === 'ar' || value === 'en'; }
