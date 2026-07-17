import type { Column } from './components/DataTable'
import type { Row } from './store'

export interface CrudConfig {
  columns: Column[]
  seed: Row[]
}

const statusColors: Record<string, string> = {
  Active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  New: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Qualified: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  Won: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Lost: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Shipped: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Open: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'In Progress': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Done: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  High: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Low: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  'In Stock': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'Low Stock': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'Out of Stock': 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
}

export const CRUD: Record<string, CrudConfig> = {
  'users/users': {
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role', type: 'select', options: ['Admin', 'Manager', 'Staff', 'Viewer'] },
      { key: 'branch', label: 'Branch' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['Active', 'Inactive'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, name: 'Alisher Karimov', email: 'alisher@company.uz', role: 'Admin', branch: 'Tashkent', status: 'Active' },
      { id: 2, name: 'Dilnoza Yusupova', email: 'dilnoza@company.uz', role: 'Manager', branch: 'Samarqand', status: 'Active' },
      { id: 3, name: 'Bekzod Rashidov', email: 'bekzod@company.uz', role: 'Staff', branch: 'Tashkent', status: 'Inactive' },
    ],
  },
  'users/roles': {
    columns: [
      { key: 'name', label: 'Role' },
      { key: 'permissions', label: 'Permissions' },
      { key: 'users', label: 'Users', type: 'number' },
    ],
    seed: [
      { id: 1, name: 'Admin', permissions: 'Full access', users: 2 },
      { id: 2, name: 'Manager', permissions: 'Read, Write', users: 5 },
      { id: 3, name: 'Staff', permissions: 'Read', users: 18 },
    ],
  },
  'crm/leads': {
    columns: [
      { key: 'name', label: 'Lead' },
      { key: 'company', label: 'Company' },
      { key: 'phone', label: 'Phone' },
      { key: 'value', label: 'Value ($)', type: 'number' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['New', 'Qualified', 'Won', 'Lost'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, name: 'Sardor Aliyev', company: 'TechnoMall', phone: '+998 90 123 45 67', value: 12000, status: 'New' },
      { id: 2, name: 'Malika Tosheva', company: 'Uzum Market', phone: '+998 91 234 56 78', value: 45000, status: 'Qualified' },
      { id: 3, name: 'Jasur Nazarov', company: 'Korzinka', phone: '+998 93 345 67 89', value: 8000, status: 'Won' },
    ],
  },
  'crm/customers': {
    columns: [
      { key: 'name', label: 'Customer' },
      { key: 'phone', label: 'Phone' },
      { key: 'city', label: 'City' },
      { key: 'orders', label: 'Orders', type: 'number' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['Active', 'Inactive'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, name: 'Aziz Umarov', phone: '+998 90 111 22 33', city: 'Tashkent', orders: 14, status: 'Active' },
      { id: 2, name: 'Nigora Islomova', phone: '+998 91 222 33 44', city: 'Bukhara', orders: 3, status: 'Active' },
      { id: 3, name: 'Rustam Qodirov', phone: '+998 93 333 44 55', city: 'Andijan', orders: 0, status: 'Inactive' },
    ],
  },
  'products/categories': {
    columns: [
      { key: 'name', label: 'Category' },
      { key: 'parent', label: 'Parent' },
      { key: 'products', label: 'Products', type: 'number' },
    ],
    seed: [
      { id: 1, name: 'Electronics', parent: '\u2014', products: 128 },
      { id: 2, name: 'Air Conditioners', parent: 'Electronics', products: 42 },
      { id: 3, name: 'Refrigerators', parent: 'Electronics', products: 30 },
    ],
  },
  'products/brands': {
    columns: [
      { key: 'name', label: 'Brand' },
      { key: 'country', label: 'Country' },
      { key: 'products', label: 'Products', type: 'number' },
    ],
    seed: [
      { id: 1, name: 'Samsung', country: 'South Korea', products: 64 },
      { id: 2, name: 'LG', country: 'South Korea', products: 51 },
      { id: 3, name: 'Artel', country: 'Uzbekistan', products: 87 },
    ],
  },
  'warehouse/stock': {
    columns: [
      { key: 'product', label: 'Product' },
      { key: 'sku', label: 'SKU' },
      { key: 'warehouse', label: 'Warehouse' },
      { key: 'qty', label: 'Qty', type: 'number' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['In Stock', 'Low Stock', 'Out of Stock'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, product: 'Samsung AC 12000 BTU', sku: 'AC-SM-12K', warehouse: 'Central', qty: 54, status: 'In Stock' },
      { id: 2, product: 'LG Refrigerator 360L', sku: 'RF-LG-360', warehouse: 'Central', qty: 6, status: 'Low Stock' },
      { id: 3, product: 'Artel TV 55"', sku: 'TV-AR-55', warehouse: 'Samarqand', qty: 0, status: 'Out of Stock' },
    ],
  },
  'sales/orders': {
    columns: [
      { key: 'number', label: 'Order #' },
      { key: 'customer', label: 'Customer' },
      { key: 'total', label: 'Total ($)', type: 'number' },
      { key: 'date', label: 'Date', type: 'date' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['Pending', 'Shipped', 'Paid'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, number: 'ORD-1001', customer: 'Aziz Umarov', total: 1200, date: '2026-07-10', status: 'Paid' },
      { id: 2, number: 'ORD-1002', customer: 'Nigora Islomova', total: 640, date: '2026-07-12', status: 'Shipped' },
      { id: 3, number: 'ORD-1003', customer: 'Rustam Qodirov', total: 2100, date: '2026-07-15', status: 'Pending' },
    ],
  },
  'hr/employee-profile': {
    columns: [
      { key: 'name', label: 'Employee' },
      { key: 'position', label: 'Position' },
      { key: 'department', label: 'Department' },
      { key: 'phone', label: 'Phone' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['Active', 'Inactive'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, name: 'Alisher Karimov', position: 'CTO', department: 'IT', phone: '+998 90 100 10 10', status: 'Active' },
      { id: 2, name: 'Dilnoza Yusupova', position: 'Sales Manager', department: 'Sales', phone: '+998 91 200 20 20', status: 'Active' },
      { id: 3, name: 'Bekzod Rashidov', position: 'Technician', department: 'Service', phone: '+998 93 300 30 30', status: 'Inactive' },
    ],
  },
  'finance/income': {
    columns: [
      { key: 'source', label: 'Source' },
      { key: 'amount', label: 'Amount ($)', type: 'number' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'account', label: 'Account' },
    ],
    seed: [
      { id: 1, source: 'Product Sales', amount: 42000, date: '2026-07-01', account: 'Bank UZS' },
      { id: 2, source: 'Service Revenue', amount: 8500, date: '2026-07-05', account: 'Cash' },
      { id: 3, source: 'Installation', amount: 3200, date: '2026-07-09', account: 'Bank USD' },
    ],
  },
  'finance/expenses': {
    columns: [
      { key: 'category', label: 'Category' },
      { key: 'amount', label: 'Amount ($)', type: 'number' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'account', label: 'Account' },
    ],
    seed: [
      { id: 1, category: 'Salaries', amount: 21000, date: '2026-07-01', account: 'Bank UZS' },
      { id: 2, category: 'Rent', amount: 3500, date: '2026-07-01', account: 'Bank UZS' },
      { id: 3, category: 'Utilities', amount: 900, date: '2026-07-03', account: 'Cash' },
    ],
  },
  'purchasing/suppliers': {
    columns: [
      { key: 'name', label: 'Supplier' },
      { key: 'contact', label: 'Contact' },
      { key: 'phone', label: 'Phone' },
      { key: 'balance', label: 'Balance ($)', type: 'number' },
    ],
    seed: [
      { id: 1, name: 'GlobalTech LLC', contact: 'Ivan P.', phone: '+998 71 200 30 40', balance: -12000 },
      { id: 2, name: 'Artel Factory', contact: 'Sardor K.', phone: '+998 71 500 60 70', balance: 0 },
      { id: 3, name: 'ImportPro', contact: 'Chen W.', phone: '+86 10 8888 7777', balance: -4500 },
    ],
  },
  'service/service-tickets': {
    columns: [
      { key: 'number', label: 'Ticket #' },
      { key: 'customer', label: 'Customer' },
      { key: 'device', label: 'Device' },
      { key: 'technician', label: 'Technician' },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['Open', 'In Progress', 'Done'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, number: 'SRV-501', customer: 'Aziz Umarov', device: 'Samsung AC', technician: 'Bekzod R.', status: 'In Progress' },
      { id: 2, number: 'SRV-502', customer: 'Nigora Islomova', device: 'LG Fridge', technician: 'Unassigned', status: 'Open' },
      { id: 3, number: 'SRV-503', customer: 'Rustam Qodirov', device: 'Artel TV', technician: 'Bekzod R.', status: 'Done' },
    ],
  },
  'tasks/tasks': {
    columns: [
      { key: 'title', label: 'Task' },
      { key: 'assignee', label: 'Assignee' },
      { key: 'due', label: 'Due', type: 'date' },
      {
        key: 'priority',
        label: 'Priority',
        type: 'badge',
        options: ['High', 'Medium', 'Low'],
        colors: statusColors,
      },
      {
        key: 'status',
        label: 'Status',
        type: 'badge',
        options: ['Open', 'In Progress', 'Done'],
        colors: statusColors,
      },
    ],
    seed: [
      { id: 1, title: 'Prepare Q3 sales report', assignee: 'Dilnoza Y.', due: '2026-07-20', priority: 'High', status: 'In Progress' },
      { id: 2, title: 'Onboard new technician', assignee: 'Alisher K.', due: '2026-07-25', priority: 'Medium', status: 'Open' },
      { id: 3, title: 'Update product catalog', assignee: 'Bekzod R.', due: '2026-07-18', priority: 'Low', status: 'Done' },
    ],
  },
}

export const getCrud = (groupId: string, itemId: string): CrudConfig | undefined =>
  CRUD[`${groupId}/${itemId}`]
