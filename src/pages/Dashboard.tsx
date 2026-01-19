import { Link } from 'react-router-dom'
import { 
  CheckCircleIcon, 
  CalendarIcon, 
  InboxStackIcon, 
  BookOpenIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'
import { useTodoStore } from '../stores/todoStore'
import { useDeadlineStore } from '../stores/deadlineStore'
import { useBacklogStore } from '../stores/backlogStore'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export default function Dashboard() {
  const today = format(new Date(), 'yyyy-MM-dd')
  const { todos } = useTodoStore()
  const { deadlines } = useDeadlineStore()
  const { backlogItems } = useBacklogStore()
  
  const todayTodos = todos.filter(t => t.date === today)
  const completedToday = todayTodos.filter(t => t.completed).length
  const pendingBacklog = backlogItems.filter(b => !b.completed).length
  
  // Get upcoming deadlines (next 7 days)
  const upcomingDeadlines = deadlines
    .filter(d => !d.completed && d.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {format(new Date(), 'EEEE', { locale: zhCN })}
        </h1>
        <p className="text-slate-500 mt-1">
          {format(new Date(), 'yyyy年M月d日', { locale: zhCN })}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/todos" className="card group hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">今日待办</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {completedToday}/{todayTodos.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors">
              <CheckCircleIcon className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </Link>

        <Link to="/calendar" className="card group hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">即将到期</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {upcomingDeadlines.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
              <CalendarIcon className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </Link>

        <Link to="/backlog" className="card group hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">积压任务</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {pendingBacklog}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center group-hover:bg-violet-200 transition-colors">
              <InboxStackIcon className="w-6 h-6 text-violet-600" />
            </div>
          </div>
        </Link>

        <Link to="/knowledge" className="card group hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">知识库</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                浏览
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
              <BookOpenIcon className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </Link>
      </div>

      {/* Today's Tasks & Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">今日待办</h2>
            <Link to="/todos" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
              查看全部 <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          
          {todayTodos.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <CheckCircleIcon className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p>今天没有待办事项</p>
              <Link to="/todos" className="text-primary-600 hover:text-primary-700 text-sm mt-2 inline-block">
                添加任务
              </Link>
            </div>
          ) : (
            <ul className="space-y-2">
              {todayTodos.slice(0, 5).map(todo => (
                <li key={todo.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                  <span className={`w-2 h-2 rounded-full ${
                    todo.priority === 'high' ? 'bg-red-500' :
                    todo.priority === 'medium' ? 'bg-amber-500' : 'bg-slate-300'
                  }`} />
                  <span className={`flex-1 ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                    {todo.title}
                  </span>
                  {todo.completed && (
                    <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">即将到期</h2>
            <Link to="/calendar" className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1">
              查看月历 <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          
          {upcomingDeadlines.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <CalendarIcon className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p>近期没有截止日期</p>
              <Link to="/calendar" className="text-primary-600 hover:text-primary-700 text-sm mt-2 inline-block">
                添加截止日期
              </Link>
            </div>
          ) : (
            <ul className="space-y-2">
              {upcomingDeadlines.map(deadline => (
                <li key={deadline.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    deadline.date === today ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {format(new Date(deadline.date), 'M/d')}
                  </span>
                  <span className="flex-1 text-slate-700">{deadline.title}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    deadline.type === 'work' ? 'bg-blue-100 text-blue-700' :
                    deadline.type === 'personal' ? 'bg-emerald-100 text-emerald-700' :
                    deadline.type === 'study' ? 'bg-violet-100 text-violet-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {deadline.type === 'work' ? '工作' :
                     deadline.type === 'personal' ? '个人' :
                     deadline.type === 'study' ? '学习' : '其他'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

