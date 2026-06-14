// src/services/api.js
const STORAGE_KEYS = {
  USERS: 'equipment_users',
  CATEGORIES: 'equipment_categories',
  BRANDS: 'equipment_brands',
  ITEMS: 'equipment_items',
  ADDRESSES: 'equipment_addresses',
  ITEM_ATTRIBUTES: 'equipment_item_attributes',
  REPAIRS: 'equipment_repairs'
}

// Инициализация демо-данных
const initDemoData = () => {
  // Категории
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify([
      { id: 1, name: 'Ноутбуки' },
      { id: 2, name: 'Принтеры' },
      { id: 3, name: 'Мониторы' },
      { id: 4, name: 'Серверы' }
    ]))
  }

  // Бренды
  if (!localStorage.getItem(STORAGE_KEYS.BRANDS)) {
    localStorage.setItem(STORAGE_KEYS.BRANDS, JSON.stringify([
      { id: 1, name: 'Lenovo' },
      { id: 2, name: 'HP' },
      { id: 3, name: 'Dell' },
      { id: 4, name: 'Apple' }
    ]))
  }

  // Адреса
  if (!localStorage.getItem(STORAGE_KEYS.ADDRESSES)) {
    localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify([
      { id: 1, branch: 'Москва', building: 'А', floor: 1, room: '101' },
      { id: 2, branch: 'Москва', building: 'А', floor: 2, room: '205' },
      { id: 3, branch: 'Санкт-Петербург', building: 'Б', floor: 1, room: '15' },
      { id: 4, branch: 'Ремонтная зона', building: 'Сервис', floor: 0, room: 'R-01' }
    ]))
  }

  // Пользователи
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([
      { id: 1, name: 'Иван Иванов', login: 'ivanov', password: '123' },
      { id: 2, name: 'Петр Петров', login: 'petrov', password: '123' }
    ]))
  }

  // Техника
  if (!localStorage.getItem(STORAGE_KEYS.ITEMS)) {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify([
      { 
        id: 1, serial_id: 'LEN-T14-001', name: 'ThinkPad T14', status: 'in_use', 
        added_date: '2025-01-15', address_id: 1, category_id: 1, brand_id: 1 
      },
      { 
        id: 2, serial_id: 'HP-LJ-002', name: 'LaserJet Pro', status: 'in_repair', 
        added_date: '2024-06-10', address_id: 4, category_id: 2, brand_id: 2 
      },
      { 
        id: 3, serial_id: 'DEL-P24-003', name: 'P2422H', status: 'in_stock', 
        added_date: '2026-01-20', address_id: 2, category_id: 3, brand_id: 3 
      }
    ]))
  }
}

initDemoData()

// Базовые CRUD операции
export const api = {
  // Получение всех записей
  getAll: (key) => JSON.parse(localStorage.getItem(STORAGE_KEYS[key]) || '[]'),
  
  // Получение по ID
  getById: (key, id) => {
    const items = api.getAll(key)
    return items.find(item => item.id === parseInt(id))
  },
  
  // Создание
  create: (key, data) => {
    const items = api.getAll(key)
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1
    const newItem = { ...data, id: newId }
    items.push(newItem)
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(items))
    return newItem
  },
  
  // Обновление
  update: (key, id, data) => {
    const items = api.getAll(key)
    const index = items.findIndex(item => item.id === parseInt(id))
    if (index !== -1) {
      items[index] = { ...items[index], ...data }
      localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(items))
      return items[index]
    }
    return null
  },
  
  // Удаление
  delete: (key, id) => {
    const items = api.getAll(key)
    const filtered = items.filter(item => item.id !== parseInt(id))
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(filtered))
  },

  // Специальные методы для техники
  getItemsWithDetails: () => {
    const items = api.getAll('ITEMS')
    const categories = api.getAll('CATEGORIES')
    const brands = api.getAll('BRANDS')
    const addresses = api.getAll('ADDRESSES')
    const attributes = api.getAll('ITEM_ATTRIBUTES')
    
    return items.map(item => ({
      ...item,
      category: categories.find(c => c.id === item.category_id)?.name,
      brand: brands.find(b => b.id === item.brand_id)?.name,
      address: addresses.find(a => a.id === item.address_id),
      attributes: attributes.filter(a => a.item_id === item.id),
      age: calculateAge(item.added_date)
    }))
  },

  // Методы для ремонтов
  createRepair: (repairData) => {
    const repairs = api.getAll('REPAIRS')
    const newId = repairs.length > 0 ? Math.max(...repairs.map(r => r.id)) + 1 : 1
    const newRepair = { ...repairData, id: newId, date: new Date().toISOString().split('T')[0] }
    repairs.push(newRepair)
    localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(repairs))
    
    // Обновляем статус техники
    api.update('ITEMS', repairData.item_id, { status: 'in_repair', address_id: repairData.to_address_id })
    return newRepair
  }
}

const calculateAge = (addedDate) => {
  const added = new Date(addedDate)
  const now = new Date()
  const years = now.getFullYear() - added.getFullYear()
  const months = now.getMonth() - added.getMonth()
  
  if (years < 1) return 'lessThan1Year'
  if (years === 1 && months < 0) return 'lessThan1Year'
  if (years < 3) return 'between1And3'
  return 'moreThan3'
}



// Получение всех ремонтов с деталями
getRepairsWithDetails: () => {
  const repairs = api.getAll('REPAIRS')
  const items = api.getItemsWithDetails()
  const addresses = api.getAll('ADDRESSES')
  const users = api.getAll('USERS')
  
  return repairs.map(repair => ({
    ...repair,
    item: items.find(i => i.id === repair.item_id),
    from_address: addresses.find(a => a.id === repair.from_address_id),
    to_address: addresses.find(a => a.id === repair.to_address_id),
    user: users.find(u => u.id === repair.user_id)
  }))
}

// Обновление метода createRepair
createRepair: (repairData) => {
  const repairs = api.getAll('REPAIRS')
  const newId = repairs.length > 0 ? Math.max(...repairs.map(r => r.id)) + 1 : 1
  const newRepair = { 
    ...repairData, 
    id: newId, 
    date: repairData.date || new Date().toISOString().split('T')[0],
    completion_date: null,
    status: 'active'
  }
  repairs.push(newRepair)
  localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(repairs))
  
  // Обновляем статус техники
  api.update('ITEMS', repairData.item_id, { status: 'in_repair', address_id: repairData.to_address_id })
  return newRepair
}