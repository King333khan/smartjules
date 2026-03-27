import {
  Search,
  Bell,
  Settings,
  Plus,
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarCheck,
  FileText,
  Wallet,
  Calendar,
  BarChart3,
  Filter,
  Download,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

function App() {
  return (
    <div className="flex min-h-screen bg-[#f8f9fc] font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-[260px] bg-[#f0f2f5] flex flex-col justify-between border-r border-slate-200">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-8">
            <div className="bg-blue-700 p-2 rounded-xl text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900 leading-tight">Academic<br/>Curator</h1>
              <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-1">Management Portal</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-4 px-3 space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-blue-50 text-blue-700 rounded-lg relative font-medium">
              <LayoutDashboard size={20} />
              Dashboard
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-700 rounded-l-full"></div>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <Users size={20} />
              Students
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <GraduationCap size={20} />
              Teachers
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <CalendarCheck size={20} />
              Attendance
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <FileText size={20} />
              Exams
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <Wallet size={20} />
              Fees
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <Calendar size={20} />
              Timetable
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <BarChart3 size={20} />
              Reports
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
              <Bell size={20} />
              Notifications
            </a>
          </nav>
        </div>

        {/* User Profile */}
        <div className="p-6 border-t border-slate-200/60 mt-8">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
              alt="Dr. Julian Vance"
              className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
            />
            <div>
              <p className="font-semibold text-sm text-slate-900">Dr. Julian Vance</p>
              <p className="text-xs text-slate-500">System Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="flex items-center justify-between px-8 py-6 bg-white border-b border-slate-100/0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search students, records, or documents..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#f4f5f7] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-shadow"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell size={20} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Settings size={20} />
            </button>
            <button className="ml-2 flex items-center gap-2 bg-[#1a365d] hover:bg-[#122849] text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors">
              <Plus size={18} />
              Admin
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Institutional Overview Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Institutional Overview</h2>
            <p className="text-slate-500 text-base">Curating academic excellence for the 2023-2024 Semester.</p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {/* Total Students */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-blue-700 relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                  <Users size={24} />
                </div>
                <span className="bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-md text-xs font-semibold">
                  +12% vs LY
                </span>
              </div>
              <p className="text-sm text-slate-500 font-medium mb-1">Total Students</p>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">1,482</h3>
              <div className="w-full bg-slate-100 rounded-full h-1.5">
                <div className="bg-blue-700 h-1.5 rounded-full w-3/4"></div>
              </div>
            </div>

            {/* Total Teachers */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-slate-300 relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-slate-100 p-3 rounded-xl text-slate-500">
                  <GraduationCap size={24} />
                </div>
                <span className="bg-slate-100 text-slate-500 px-2.5 py-1 rounded-md text-xs font-semibold">
                  Stable
                </span>
              </div>
              <p className="text-sm text-slate-500 font-medium mb-1">Total Teachers</p>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">96</h3>
              <div className="flex gap-1">
                <div className="bg-slate-400 h-1.5 rounded-full flex-1"></div>
                <div className="bg-slate-500 h-1.5 rounded-full flex-1"></div>
                <div className="bg-slate-200 h-1.5 rounded-full flex-1"></div>
              </div>
            </div>

            {/* Attendance */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-emerald-500 relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-500">
                  <CalendarCheck size={24} />
                </div>
                <span className="bg-rose-50 text-rose-600 px-2.5 py-1 rounded-md text-xs font-semibold">
                  -2% Weekly
                </span>
              </div>
              <p className="text-sm text-slate-500 font-medium mb-1">Attendance</p>
              <h3 className="text-3xl font-bold text-slate-900 mb-2">94.2%</h3>
              <p className="text-xs text-slate-400 italic">Daily Average across all classes</p>
            </div>

            {/* Fee Collection */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-t-blue-700 relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                  <Wallet size={24} />
                </div>
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face" alt="Parent" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" alt="Parent" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                </div>
              </div>
              <p className="text-sm text-slate-500 font-medium mb-1">Fee Collection</p>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">$42.8k</h3>
              <p className="text-xs font-semibold text-blue-700">82% of Target Collected</p>
            </div>
          </div>

          {/* Attendance Logs Table */}
          <div className="bg-white rounded-3xl shadow-sm mb-10 overflow-hidden border border-slate-100">
            <div className="p-6 pb-0 flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">Attendance Logs</h3>
                <p className="text-sm text-slate-500">Real-time monitoring of student presence.</p>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-medium transition-colors border border-slate-200">
                  <Filter size={16} />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-medium transition-colors border border-slate-200">
                  <Download size={16} />
                  Export
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[25%]">Student Name</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[15%]">Student ID</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[20%]">Class</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[15%]">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-[15%]">Check-In Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right w-[10%]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {/* Row 1 */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?w=100&h=100&fit=crop&crop=face" alt="Amara Okafor" className="w-10 h-10 rounded-xl object-cover bg-slate-100" />
                        <span className="font-semibold text-slate-900">Amara Okafor</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">STU-2024-041</td>
                    <td className="px-6 py-4 text-sm text-slate-600">Grade 11 - Art</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                        Present
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">08:12 AM</td>
                    <td className="px-6 py-4 text-right">
                      {/* Empty actions as per design */}
                    </td>
                  </tr>

                  {/* Row 2 */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face" alt="Liam Sterling" className="w-10 h-10 rounded-xl object-cover bg-slate-100" />
                        <span className="font-semibold text-slate-900">Liam Sterling</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">STU-2024-098</td>
                    <td className="px-6 py-4 text-sm text-slate-600">Grade 12 - Physics</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                        Absent
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">--:-- --</td>
                    <td className="px-6 py-4 text-right"></td>
                  </tr>

                  {/* Row 3 */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face" alt="Elena Rodriguez" className="w-10 h-10 rounded-xl object-cover bg-slate-100" />
                        <span className="font-semibold text-slate-900">Elena Rodriguez</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">STU-2024-112</td>
                    <td className="px-6 py-4 text-sm text-slate-600">Grade 10 - Math</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                        Present
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">08:05 AM</td>
                    <td className="px-6 py-4 text-right"></td>
                  </tr>

                  {/* Row 4 */}
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="David Chen" className="w-10 h-10 rounded-xl object-cover bg-slate-100" />
                        <span className="font-semibold text-slate-900">David Chen</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">STU-2024-215</td>
                    <td className="px-6 py-4 text-sm text-slate-600">Grade 12 - Biology</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                        Late
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">08:45 AM</td>
                    <td className="px-6 py-4 text-right"></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white">
              <span className="text-sm text-slate-500">Showing 4 of 1,482 Student Logs</span>
              <div className="flex items-center gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 disabled:opacity-50">
                  <ChevronLeft size={16} />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#1a365d] text-white font-medium text-sm">
                  1
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 font-medium text-sm">
                  2
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Section: Exam Blocks & Faculty Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming Exam Blocks */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6 border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-900">Upcoming Exam Blocks</h3>
                <a href="#" className="text-sm font-semibold text-blue-700 hover:text-blue-800 flex items-center gap-1">
                  View Schedule <ArrowRight size={16} />
                </a>
              </div>

              <div className="space-y-4">
                {/* Exam 1 */}
                <div className="bg-[#fafbfc] rounded-2xl p-4 flex items-center gap-4">
                  <div className="bg-white px-4 py-3 rounded-xl text-center border border-slate-100 min-w-[70px]">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Oct</div>
                    <div className="text-xl font-bold text-slate-800">12</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 text-base">Advanced Calculus - Midterm</h4>
                    <p className="text-sm text-slate-500 mt-0.5">Hall A • 09:00 AM - 11:30 AM</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                    HIGH STAKES
                  </span>
                </div>

                {/* Exam 2 */}
                <div className="bg-[#fafbfc] rounded-2xl p-4 flex items-center gap-4">
                  <div className="bg-white px-4 py-3 rounded-xl text-center border border-slate-100 min-w-[70px]">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Oct</div>
                    <div className="text-xl font-bold text-slate-800">14</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 text-base">Modern Literature - Quiz II</h4>
                    <p className="text-sm text-slate-500 mt-0.5">Room 402 • 02:00 PM - 03:00 PM</p>
                  </div>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                    REGULAR
                  </span>
                </div>
              </div>
            </div>

            {/* Faculty Performance */}
            <div className="bg-[#2649b5] rounded-3xl p-8 text-white relative overflow-hidden">
              {/* Decorative circle */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

              <h3 className="text-xl font-bold mb-3 relative z-10">Faculty Performance</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-8 relative z-10">
                System-generated teacher satisfaction scores based on peer reviews and attendance.
              </p>

              <div className="mt-auto relative z-10">
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-6xl font-bold">9.2</span>
                  <span className="text-blue-200 text-xl">/10</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <span className="font-semibold text-white">Top 5% Regionally</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
