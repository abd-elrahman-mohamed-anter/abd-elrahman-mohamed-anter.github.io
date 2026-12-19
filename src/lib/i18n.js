import { createContext, useContext } from 'react';

const STR = {
  en: {
    work: 'View work',
    cv: 'Résumé',
    terminalHint: 'Type a command — try `help`',
    send: 'Send message',
    sending: 'Opening…',
    sent: 'Your email app should be open with the message ready to send.',
    formNote: 'The form opens your email app. There is no backend to maintain.',
    name: 'Name',
    email: 'Email',
    msg: 'Message',
    challenge: 'Challenge',
    approach: 'Approach',
    result: 'Result',
    open: 'Open repository',
    close: 'Close',
    available: 'Available',
    based: 'Based in',
    stack: 'Stack',
    certs: 'Certifications',
    learning: 'Currently learning',
    inProgress: 'in progress',
    live: 'live',
    simulated: 'simulated telemetry',
    present: 'Present'
  },
  ar: {
    work: 'شوف الأعمال',
    cv: 'السيرة الذاتية',
    terminalHint: 'اكتب أمر — جرّب `help`',
    send: 'إرسال',
    sending: 'جاري الفتح…',
    sent: 'برنامج البريد المفروض يكون فتح ومعاه الرسالة جاهزة للإرسال.',
    formNote: 'الفورم بيفتح برنامج البريد عندك. مفيش سيرفر محتاج صيانة.',
    name: 'الاسم',
    email: 'البريد',
    msg: 'الرسالة',
    challenge: 'التحدي',
    approach: 'الحل',
    result: 'النتيجة',
    open: 'افتح الريبو',
    close: 'إغلاق',
    available: 'متاح',
    based: 'مقيم في',
    stack: 'الأدوات',
    certs: 'الشهادات',
    learning: 'بتعلم دلوقتي',
    inProgress: 'شغال عليه',
    live: 'مباشر',
    simulated: 'بيانات توضيحية',
    present: 'حتى الآن'
  }
};
export const makeT = lang => k => (STR[lang] || STR.en)[k] ?? STR.en[k] ?? k;
export const I18n = createContext(makeT('en'));
export const useT = () => useContext(I18n);
