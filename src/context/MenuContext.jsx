import { createContext, useContext, useState, useEffect } from 'react'
import { menuItems as defaultMenuItems } from '../data/menu'

const MenuContext = createContext()

export const useMenu = () => {
  const context = useContext(MenuContext)
  if (!context) {
    throw new Error('useMenu must be used within MenuProvider')
  }
  return context
}

export const MenuProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState(() => {
    const savedMenu = localStorage.getItem('menuItems')
    return savedMenu ? JSON.parse(savedMenu) : defaultMenuItems
  })

  useEffect(() => {
    localStorage.setItem('menuItems', JSON.stringify(menuItems))
  }, [menuItems])

  const addMenuItem = (category, item) => {
    const newItem = {
      id: `${category[0]}${Date.now()}`,
      ...item
    }
    setMenuItems(prev => ({
      ...prev,
      [category]: [...prev[category], newItem]
    }))
    return newItem
  }

  const deleteMenuItem = (category, itemId) => {
    setMenuItems(prev => ({
      ...prev,
      [category]: prev[category].filter(item => item.id !== itemId)
    }))
  }

  const updateMenuItem = (category, itemId, updatedItem) => {
    setMenuItems(prev => ({
      ...prev,
      [category]: prev[category].map(item => 
        item.id === itemId ? { ...item, ...updatedItem } : item
      )
    }))
  }

  return (
    <MenuContext.Provider value={{ menuItems, addMenuItem, deleteMenuItem, updateMenuItem }}>
      {children}
    </MenuContext.Provider>
  )
}
