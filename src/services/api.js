// src/services/api.js
const STORAGE_KEYS = {
  USERS: 'equipment_users',
  CATEGORIES: 'equipment_categories',
  BRANDS: 'equipment_brands',
  ITEMS: 'equipment_items',
  ADDRESSES: 'equipment_addresses',
  ITEM_ATTRIBUTES: 'equipment_item_attributes',
  REPAIRS: 'equipment_repairs',
  MOVEMENTS: 'equipment_movements',
  CONSUMABLES: 'equipment_consumables',
  CONSUMABLE_MOVEMENTS: 'equipment_consumable_movements',
  CONSUMABLE_CATEGORIES: 'equipment_consumable_categories',
  CARTRIDGES: 'equipment_cartridges',
  CARTRIDGE_MOVEMENTS: 'equipment_cartridge_movements',
  CARTRIDGE_MODELS: 'equipment_cartridge_models'
}

// Инициализация демо-данных
const initDemoData = () => {
  // Категории техники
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

  // Перемещения
  if (!localStorage.getItem(STORAGE_KEYS.MOVEMENTS)) {
    localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify([
      {
        id: 1,
        date: '2026-06-10',
        item_id: 1,
        from_address_id: 1,
        to_address_id: 2,
        reason: 'Перевод в другой отдел',
        movement_type: 'internal',
        user_id: 1,
        created_at: '2026-06-10T10:00:00.000Z'
      },
      {
        id: 2,
        date: '2026-06-12',
        item_id: 3,
        from_address_id: 2,
        to_address_id: 1,
        reason: 'Выдача сотруднику Иванову',
        movement_type: 'issuance',
        user_id: 1,
        created_at: '2026-06-12T14:30:00.000Z'
      }
    ]))
  }

  // Ремонты
  if (!localStorage.getItem(STORAGE_KEYS.REPAIRS)) {
    localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify([]))
  }

  // Категории расходников
  if (!localStorage.getItem(STORAGE_KEYS.CONSUMABLE_CATEGORIES)) {
    localStorage.setItem(STORAGE_KEYS.CONSUMABLE_CATEGORIES, JSON.stringify([
      { id: 1, name: 'Клавиатуры' },
      { id: 2, name: 'Мыши' },
      { id: 3, name: 'Кабели' },
      { id: 4, name: 'Блоки питания' }
    ]))
  }

  // Расходные материалы
  if (!localStorage.getItem(STORAGE_KEYS.CONSUMABLES)) {
    localStorage.setItem(STORAGE_KEYS.CONSUMABLES, JSON.stringify([
      { 
        id: 1, 
        name: 'Logitech MK235', 
        brand: 'Logitech',
        category_id: 1,
        condition: 'new',
        quantity: 100,
        min_quantity: 10,
        unit: 'шт',
        location_address_id: 1,
        added_date: '2026-01-15',
        last_updated: '2026-06-15',
        description: 'Беспроводная клавиатура+мышь'
      },
      { 
        id: 2, 
        name: 'Defender Office', 
        brand: 'Defender',
        category_id: 1,
        condition: 'used',
        quantity: 25,
        min_quantity: 5,
        unit: 'шт',
        location_address_id: 2,
        added_date: '2026-03-10',
        last_updated: '2026-06-14',
        description: 'Проводная клавиатура'
      }
    ]))
  }

  // Движения расходников
  if (!localStorage.getItem(STORAGE_KEYS.CONSUMABLE_MOVEMENTS)) {
    localStorage.setItem(STORAGE_KEYS.CONSUMABLE_MOVEMENTS, JSON.stringify([
      {
        id: 1,
        consumable_id: 1,
        type: 'issue',
        quantity: 10,
        date: '2026-06-10',
        to_user: 'Иван Иванов',
        to_department: 'Бухгалтерия',
        reason: 'Выдача сотруднику для работы',
        created_by: 1,
        created_at: '2026-06-10T10:00:00.000Z'
      }
    ]))
  }

  // Модели картриджей
  if (!localStorage.getItem(STORAGE_KEYS.CARTRIDGE_MODELS)) {
    localStorage.setItem(STORAGE_KEYS.CARTRIDGE_MODELS, JSON.stringify([
      { id: 1, name: 'HP CF283A', brand: 'HP', compatible_printers: 'HP LaserJet M125, M127' },
      { id: 2, name: 'Canon 045H', brand: 'Canon', compatible_printers: 'Canon i-SENSYS MF740 Series' },
      { id: 3, name: 'Xerox 106R03475', brand: 'Xerox', compatible_printers: 'Xerox WorkCentre 6515' },
      { id: 4, name: 'Samsung MLT-D101S', brand: 'Samsung', compatible_printers: 'Samsung ML-2160, SCX-3400' }
    ]))
  }

  // Картриджи
  if (!localStorage.getItem(STORAGE_KEYS.CARTRIDGES)) {
    localStorage.setItem(STORAGE_KEYS.CARTRIDGES, JSON.stringify([
      { 
        id: 1,
        model_id: 1,
        serial_number: 'HP283-001',
        status: 'filled', // filled или empty
        quantity: 10,
        min_quantity: 2,
        location_address_id: 1,
        added_date: '2026-01-15',
        last_updated: '2026-06-15',
        description: 'Оригинальный картридж HP'
      },
      { 
        id: 2,
        model_id: 1,
        serial_number: 'HP283-002',
        status: 'empty',
        quantity: 5,
        min_quantity: 2,
        location_address_id: 2,
        added_date: '2026-03-10',
        last_updated: '2026-06-14',
        description: 'Пустые картриджи на возврат'
      },
      { 
        id: 3,
        model_id: 2,
        serial_number: 'CAN045-001',
        status: 'filled',
        quantity: 15,
        min_quantity: 3,
        location_address_id: 1,
        added_date: '2026-02-20',
        last_updated: '2026-06-10',
        description: 'Совместимый картридж Canon'
      }
    ]))
  }

  // Движения картриджей
  if (!localStorage.getItem(STORAGE_KEYS.CARTRIDGE_MOVEMENTS)) {
    localStorage.setItem(STORAGE_KEYS.CARTRIDGE_MOVEMENTS, JSON.stringify([
      {
        id: 1,
        cartridge_id: 1,
        type: 'issue',
        quantity: 3,
        date: '2026-06-10',
        to_user: 'Иван Иванов',
        to_department: 'Бухгалтерия',
        to_printer: 'HP LaserJet M127',
        reason: 'Установка в принтер',
        created_by: 1,
        created_at: '2026-06-10T10:00:00.000Z'
      },
      {
        id: 2,
        cartridge_id: 1,
        type: 'receipt',
        quantity: 20,
        date: '2026-06-01',
        supplier: 'ООО "Картридж Сервис"',
        invoice_number: 'INV-002',
        reason: 'Пополнение склада',
        created_by: 1,
        created_at: '2026-06-01T14:00:00.000Z'
      }
    ]))
  }
}

initDemoData()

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

// Базовые CRUD операции
export const api = {
  getAll: (key) => JSON.parse(localStorage.getItem(STORAGE_KEYS[key]) || '[]'),
  
  getById: (key, id) => {
    const items = api.getAll(key)
    return items.find(item => item.id === parseInt(id))
  },
  
  create: (key, data) => {
    const items = api.getAll(key)
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1
    const newItem = { ...data, id: newId }
    items.push(newItem)
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(items))
    return newItem
  },
  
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
    const newRepair = { 
      ...repairData, 
      id: newId, 
      date: repairData.date || new Date().toISOString().split('T')[0],
      completion_date: null,
      status: 'active'
    }
    repairs.push(newRepair)
    localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(repairs))
    
    api.update('ITEMS', repairData.item_id, { status: 'in_repair', address_id: repairData.to_address_id })
    return newRepair
  },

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
  },

  // Методы для перемещений
  createMovement: (movementData) => {
    const movements = api.getAll('MOVEMENTS')
    const newId = movements.length > 0 ? Math.max(...movements.map(m => m.id)) + 1 : 1
    const newMovement = { 
      ...movementData, 
      id: newId,
      created_at: new Date().toISOString()
    }
    movements.push(newMovement)
    localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(movements))
    
    api.update('ITEMS', movementData.item_id, { address_id: movementData.to_address_id })
    
    if (movementData.movement_type === 'issuance') {
      api.update('ITEMS', movementData.item_id, { status: 'in_use' })
    }
    
    if (movementData.movement_type === 'return') {
      api.update('ITEMS', movementData.item_id, { status: 'in_stock' })
    }
    
    return newMovement
  },

  getMovementsWithDetails: () => {
    const movements = api.getAll('MOVEMENTS')
    const items = api.getItemsWithDetails()
    const addresses = api.getAll('ADDRESSES')
    
    return movements.map(movement => ({
      ...movement,
      item: items.find(i => i.id === movement.item_id),
      from_address: addresses.find(a => a.id === movement.from_address_id),
      to_address: addresses.find(a => a.id === movement.to_address_id)
    }))
  },

  // Методы для расходников
  createConsumableMovement: (movementData) => {
    const movements = api.getAll('CONSUMABLE_MOVEMENTS')
    const newId = movements.length > 0 ? Math.max(...movements.map(m => m.id)) + 1 : 1
    const newMovement = { 
      ...movementData, 
      id: newId,
      created_at: new Date().toISOString()
    }
    movements.push(newMovement)
    localStorage.setItem(STORAGE_KEYS.CONSUMABLE_MOVEMENTS, JSON.stringify(movements))
    
    const consumable = api.getById('CONSUMABLES', movementData.consumable_id)
    if (consumable) {
      let newQuantity = consumable.quantity
      if (movementData.type === 'issue' || movementData.type === 'write_off') {
        newQuantity -= movementData.quantity
      } else if (movementData.type === 'receipt' || movementData.type === 'return') {
        newQuantity += movementData.quantity
      }
      
      api.update('CONSUMABLES', movementData.consumable_id, { 
        quantity: newQuantity,
        last_updated: new Date().toISOString().split('T')[0]
      })
    }
    
    return newMovement
  },

  getConsumableMovements: (consumableId) => {
    const movements = api.getAll('CONSUMABLE_MOVEMENTS')
    return movements.filter(m => m.consumable_id === consumableId)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  },

  getConsumablesWithDetails: () => {
    const consumables = api.getAll('CONSUMABLES')
    const categories = api.getAll('CONSUMABLE_CATEGORIES')
    const addresses = api.getAll('ADDRESSES')
    
    return consumables.map(c => ({
      ...c,
      category: categories.find(cat => cat.id === c.category_id)?.name,
      location: addresses.find(addr => addr.id === c.location_address_id),
      isLowStock: c.quantity <= c.min_quantity
    }))
  },

  // Методы для картриджей
  getCartridgesWithDetails: () => {
    const cartridges = api.getAll('CARTRIDGES')
    const models = api.getAll('CARTRIDGE_MODELS')
    const addresses = api.getAll('ADDRESSES')
    
    return cartridges.map(c => ({
      ...c,
      model: models.find(m => m.id === c.model_id),
      location: addresses.find(addr => addr.id === c.location_address_id),
      isLowStock: c.quantity <= c.min_quantity,
      statusText: c.status === 'filled' ? 'Заполненный' : 'Пустой',
      statusColor: c.status === 'filled' ? '#52c41a' : '#ff4d4f'
    }))
  },

  createCartridgeMovement: (movementData) => {
    const movements = api.getAll('CARTRIDGE_MOVEMENTS')
    const newId = movements.length > 0 ? Math.max(...movements.map(m => m.id)) + 1 : 1
    const newMovement = { 
      ...movementData, 
      id: newId,
      created_at: new Date().toISOString()
    }
    movements.push(newMovement)
    localStorage.setItem(STORAGE_KEYS.CARTRIDGE_MOVEMENTS, JSON.stringify(movements))
    
    const cartridge = api.getById('CARTRIDGES', movementData.cartridge_id)
    if (cartridge) {
      let newQuantity = cartridge.quantity
      if (movementData.type === 'issue' || movementData.type === 'write_off') {
        newQuantity -= movementData.quantity
      } else if (movementData.type === 'receipt' || movementData.type === 'return') {
        newQuantity += movementData.quantity
      }
      
      api.update('CARTRIDGES', movementData.cartridge_id, { 
        quantity: newQuantity,
        last_updated: new Date().toISOString().split('T')[0]
      })
    }
    
    return newMovement
  },

  getCartridgeMovements: (cartridgeId) => {
    const movements = api.getAll('CARTRIDGE_MOVEMENTS')
    return movements.filter(m => m.cartridge_id === cartridgeId)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }
}