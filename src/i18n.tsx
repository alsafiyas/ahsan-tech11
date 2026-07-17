import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'uz' | 'ru' | 'en'

type Dict = Record<string, string>

const uz: Dict = {
  'app.name': 'ERP Tizimi',
  'app.tagline': 'Biznesni boshqarish platformasi',
  'nav.dashboard': 'Boshqaruv paneli',
  'nav.search': 'Qidirish...',
  'nav.logout': 'Chiqish',
  'nav.profile': 'Profil',
  'auth.title': 'Tizimga kirish',
  'auth.subtitle': 'Davom etish uchun hisobingizga kiring',
  'auth.email': 'Email',
  'auth.password': 'Parol',
  'auth.login': 'Kirish',
  'auth.hint': 'Istalgan email va parol bilan kiring (demo)',
  'auth.remember': 'Meni eslab qol',
  'common.add': 'Qo\u2018shish',
  'common.edit': 'Tahrirlash',
  'common.delete': 'O\u2018chirish',
  'common.save': 'Saqlash',
  'common.cancel': 'Bekor qilish',
  'common.search': 'Qidirish',
  'common.actions': 'Amallar',
  'common.noData': 'Ma\u2019lumot yo\u2018q',
  'common.total': 'Jami',
  'common.export': 'Eksport',
  'common.confirmDelete': 'Rostdan o\u2018chirmoqchimisiz?',
  'dash.welcome': 'Xush kelibsiz',
  'dash.revenue': 'Daromad',
  'dash.orders': 'Buyurtmalar',
  'dash.customers': 'Mijozlar',
  'dash.employees': 'Xodimlar',
  'dash.salesTrend': 'Sotuv dinamikasi',
  'dash.byModule': 'Modullar bo\u2018yicha',
  'dash.topModules': 'Eng faol modullar',
  'dash.recent': 'So\u2018nggi faoliyat',
  'dash.moduleCount': 'modul',
  'module.placeholder.title': 'Bu modul tayyorlanmoqda',
  'module.placeholder.desc':
    'Bu bo\u2018lim arxitekturaga kiritilgan va keyingi bosqichda to\u2018liq ishlab chiqiladi.',
  'module.records': 'yozuv',
  'group.security': 'Xavfsizlik',
  'group.users': 'Foydalanuvchilar',
  'group.hr': 'Kadrlar (HR)',
  'group.attendance': 'Davomat',
  'group.payroll': 'Ish haqi',
  'group.sales': 'Savdo',
  'group.crm': 'CRM',
  'group.products': 'Mahsulotlar',
  'group.warehouse': 'Ombor',
  'group.purchasing': 'Ta\u2019minot',
  'group.service': 'Servis markazi',
  'group.installation': 'O\u2018rnatish',
  'group.vehicles': 'Transport',
  'group.assets': 'Aktivlar',
  'group.access': 'Kirish nazorati',
  'group.cctv': 'CCTV',
  'group.finance': 'Moliya',
  'group.reports': 'Hisobotlar',
  'group.analytics': 'Tahlil',
  'group.notifications': 'Bildirishnomalar',
  'group.calendar': 'Kalendar',
  'group.tasks': 'Vazifalar',
  'group.documents': 'Hujjatlar',
  'group.branches': 'Filiallar',
  'group.settings': 'Sozlamalar',
  'group.ai': 'AI modullari',
  'group.mobile': 'Mobil ilova',
}

const ru: Dict = {
  'app.name': 'ERP Система',
  'app.tagline': 'Платформа управления бизнесом',
  'nav.dashboard': 'Панель управления',
  'nav.search': 'Поиск...',
  'nav.logout': 'Выйти',
  'nav.profile': 'Профиль',
  'auth.title': 'Вход в систему',
  'auth.subtitle': 'Войдите в аккаунт, чтобы продолжить',
  'auth.email': 'Эл. почта',
  'auth.password': 'Пароль',
  'auth.login': 'Войти',
  'auth.hint': 'Войдите с любым email и паролем (демо)',
  'auth.remember': 'Запомнить меня',
  'common.add': 'Добавить',
  'common.edit': 'Изменить',
  'common.delete': 'Удалить',
  'common.save': 'Сохранить',
  'common.cancel': 'Отмена',
  'common.search': 'Поиск',
  'common.actions': 'Действия',
  'common.noData': 'Нет данных',
  'common.total': 'Всего',
  'common.export': 'Экспорт',
  'common.confirmDelete': 'Точно удалить?',
  'dash.welcome': 'Добро пожаловать',
  'dash.revenue': 'Доход',
  'dash.orders': 'Заказы',
  'dash.customers': 'Клиенты',
  'dash.employees': 'Сотрудники',
  'dash.salesTrend': 'Динамика продаж',
  'dash.byModule': 'По модулям',
  'dash.topModules': 'Топ модулей',
  'dash.recent': 'Последняя активность',
  'dash.moduleCount': 'модуль',
  'module.placeholder.title': 'Модуль в разработке',
  'module.placeholder.desc':
    'Этот раздел включён в архитектуру и будет полностью разработан на следующем этапе.',
  'module.records': 'записей',
  'group.security': 'Безопасность',
  'group.users': 'Пользователи',
  'group.hr': 'Кадры (HR)',
  'group.attendance': 'Посещаемость',
  'group.payroll': 'Зарплата',
  'group.sales': 'Продажи',
  'group.crm': 'CRM',
  'group.products': 'Товары',
  'group.warehouse': 'Склад',
  'group.purchasing': 'Закупки',
  'group.service': 'Сервисный центр',
  'group.installation': 'Установка',
  'group.vehicles': 'Транспорт',
  'group.assets': 'Активы',
  'group.access': 'Контроль доступа',
  'group.cctv': 'CCTV',
  'group.finance': 'Финансы',
  'group.reports': 'Отчёты',
  'group.analytics': 'Аналитика',
  'group.notifications': 'Уведомления',
  'group.calendar': 'Календарь',
  'group.tasks': 'Задачи',
  'group.documents': 'Документы',
  'group.branches': 'Филиалы',
  'group.settings': 'Настройки',
  'group.ai': 'AI модули',
  'group.mobile': 'Мобильное приложение',
}

const en: Dict = {
  'app.name': 'ERP System',
  'app.tagline': 'Business management platform',
  'nav.dashboard': 'Dashboard',
  'nav.search': 'Search...',
  'nav.logout': 'Log out',
  'nav.profile': 'Profile',
  'auth.title': 'Sign in',
  'auth.subtitle': 'Log in to your account to continue',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.login': 'Log in',
  'auth.hint': 'Sign in with any email and password (demo)',
  'auth.remember': 'Remember me',
  'common.add': 'Add',
  'common.edit': 'Edit',
  'common.delete': 'Delete',
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.search': 'Search',
  'common.actions': 'Actions',
  'common.noData': 'No data',
  'common.total': 'Total',
  'common.export': 'Export',
  'common.confirmDelete': 'Delete this record?',
  'dash.welcome': 'Welcome',
  'dash.revenue': 'Revenue',
  'dash.orders': 'Orders',
  'dash.customers': 'Customers',
  'dash.employees': 'Employees',
  'dash.salesTrend': 'Sales trend',
  'dash.byModule': 'By module',
  'dash.topModules': 'Top modules',
  'dash.recent': 'Recent activity',
  'dash.moduleCount': 'modules',
  'module.placeholder.title': 'This module is coming soon',
  'module.placeholder.desc':
    'This section is included in the architecture and will be fully built in the next phase.',
  'module.records': 'records',
  'group.security': 'Security',
  'group.users': 'User Management',
  'group.hr': 'HR',
  'group.attendance': 'Attendance',
  'group.payroll': 'Payroll',
  'group.sales': 'Sales',
  'group.crm': 'CRM',
  'group.products': 'Products',
  'group.warehouse': 'Warehouse',
  'group.purchasing': 'Purchasing',
  'group.service': 'Service Center',
  'group.installation': 'Installation',
  'group.vehicles': 'Vehicle Management',
  'group.assets': 'Asset Management',
  'group.access': 'Access Control',
  'group.cctv': 'CCTV Management',
  'group.finance': 'Finance',
  'group.reports': 'Reports',
  'group.analytics': 'Analytics',
  'group.notifications': 'Notifications',
  'group.calendar': 'Calendar',
  'group.tasks': 'Task Management',
  'group.documents': 'Documents',
  'group.branches': 'Branch Management',
  'group.settings': 'Settings',
  'group.ai': 'AI Modules',
  'group.mobile': 'Mobile App',
}

const dicts: Record<Lang, Dict> = { uz, ru, en }

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'uz', label: 'O\u2018zbekcha' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
]

interface I18nCtx {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const Ctx = createContext<I18nCtx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'uz')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18nCtx>(
    () => ({
      lang,
      setLang,
      t: (key: string) => dicts[lang][key] ?? dicts.en[key] ?? key,
    }),
    [lang],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useI18n() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
