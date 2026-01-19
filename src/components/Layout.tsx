import { Outlet, NavLink } from 'react-router-dom'
import { 
  CalendarIcon, 
  BookOpenIcon 
} from '@heroicons/react/24/outline'

const navigation = [
  { name: '月历', href: '/', icon: CalendarIcon },
  { name: '知识库', href: '/knowledge', icon: BookOpenIcon },
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-primary-50">
      {/* Simplified Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-20 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 shadow-lg flex flex-col">
        {/* Logo */}
        <div className="flex items-center justify-center py-6 border-b border-slate-200/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
            <span className="text-white font-bold text-lg">P</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col items-center py-6 space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              title={item.name}
              className={({ isActive }) =>
                `flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-100 text-primary-700 shadow-sm'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                }`
              }
            >
              <item.icon className="w-6 h-6" />
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="py-4 border-t border-slate-200/60">
          <div className="text-[10px] text-slate-400 text-center">
            本地存储
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="pl-20">
        <Outlet />
      </main>
    </div>
  )
}

