import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  DollarSign,
  ShoppingCart,
  Users,
  UserCog,
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from 'lucide-react'
import { useAuth } from '../auth'
import { useI18n } from '../i18n'
import { MODULES } from '../modules'

const salesData = [
  { m: 'Jan', v: 32 },
  { m: 'Feb', v: 41 },
  { m: 'Mar', v: 38 },
  { m: 'Apr', v: 52 },
  { m: 'May', v: 49 },
  { m: 'Jun', v: 63 },
  { m: 'Jul', v: 71 },
]

const moduleData = [
  { name: 'Sales', v: 400 },
  { name: 'CRM', v: 300 },
  { name: 'Service', v: 220 },
  { name: 'Warehouse', v: 180 },
  { name: 'HR', v: 120 },
]

const pieColors = ['#3563ff', '#22c55e', '#f59e0b', '#8b5cf6', '#ef4444']

const activity = [
  { who: 'Dilnoza Y.', what: 'created order ORD-1042', when: '5m' },
  { who: 'Bekzod R.', what: 'closed service ticket SRV-503', when: '22m' },
  { who: 'Alisher K.', what: 'added new user "Kamola T."', when: '1h' },
  { who: 'System', what: 'low stock alert: LG Refrigerator 360L', when: '2h' },
  { who: 'Malika T.', what: 'won lead "Uzum Market" ($45,000)', when: '4h' },
]

function Kpi({
  icon: Icon,
  label,
  value,
  delta,
  up,
}: {
  icon: LucideIcon
  label: string
  value: string
  delta: string
  up: boolean
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300">
          <Icon size={22} />
        </div>
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold ${
            up ? 'text-emerald-600' : 'text-red-500'
          }`}
        >
          {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {delta}
        </span>
      </div>
      <div className="mt-4 text-2xl font-bold">{value}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  )
}

export function Dashboard() {
  const { user } = useAuth()
  const { t } = useI18n()
  const moduleCount = MODULES.reduce((s, g) => s + g.items.length, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">
            {t('dash.welcome')}, {user?.name} 👋
          </h1>
          <p className="text-sm text-slate-500">
            {MODULES.length} {t('dash.moduleCount')} · {moduleCount} {t('module.records')}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi icon={DollarSign} label={t('dash.revenue')} value="$248,500" delta="+12.4%" up />
        <Kpi icon={ShoppingCart} label={t('dash.orders')} value="1,284" delta="+8.1%" up />
        <Kpi icon={Users} label={t('dash.customers')} value="642" delta="+3.6%" up />
        <Kpi icon={UserCog} label={t('dash.employees')} value="48" delta="-1.2%" up={false} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-4 font-semibold">{t('dash.salesTrend')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3563ff" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3563ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b855" vertical={false} />
                <XAxis dataKey="m" fontSize={12} stroke="#94a3b8" />
                <YAxis fontSize={12} stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="v" stroke="#3563ff" strokeWidth={2} fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-semibold">{t('dash.byModule')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={moduleData} dataKey="v" nameKey="name" innerRadius={50} outerRadius={80}>
                  {moduleData.map((_, i) => (
                    <Cell key={i} fill={pieColors[i % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
            {moduleData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: pieColors[i % pieColors.length] }}
                />
                {d.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-4 font-semibold">{t('dash.topModules')}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b855" vertical={false} />
                <XAxis dataKey="name" fontSize={12} stroke="#94a3b8" />
                <YAxis fontSize={12} stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="v" fill="#3563ff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-semibold">{t('dash.recent')}</h3>
          <ul className="space-y-3">
            {activity.map((a, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {a.who[0]}
                </div>
                <div>
                  <span className="font-medium">{a.who}</span>{' '}
                  <span className="text-slate-500">{a.what}</span>
                  <div className="text-xs text-slate-400">{a.when} ago</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
