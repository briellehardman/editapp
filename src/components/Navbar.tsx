import React from 'react'
import { Menu, Settings, LogOut } from 'lucide-react'

interface NavbarProps {
  onSettingsClick: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onSettingsClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-dark-950 border-b border-dark-800 z-40">
      <div className="max-w-full h-full px-lg flex items-center justify-between">
        <div className="flex items-center gap-lg">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div>
            <span className="text-lg font-semibold text-dark-50">EditApp</span>
          </div>
        </div>

        <div className="flex items-center gap-md">
          <button
            onClick={onSettingsClick}
            className="btn-ghost p-md"
            title="Settings"
          >
            <Settings size={18} />
          </button>
          <button className="btn-ghost p-md" title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  )
}
