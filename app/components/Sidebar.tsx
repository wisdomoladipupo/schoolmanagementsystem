import Link from 'next/link';

interface SidebarProps {
  userRole: 'admin' | 'teacher' | 'student';
}

const menuItems = {
  admin: [
    { label: 'Dashboard', href: '/admin', icon: '📊' },
    { label: 'Manage Users', href: '/admin/users', icon: '👥' },
    { label: 'Classes', href: '/admin/classes', icon: '📚' },
    { label: 'Teachers', href: '/admin/teachers', icon: '👨‍🏫' },
    { label: 'Students', href: '/admin/students', icon: '🎓' },
    { label: 'Attendance', href: '/admin/attendance', icon: '📅' },
    { label: 'Reports', href: '/admin/reports', icon: '📈' },
    { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
  ],
  teacher: [
    { label: 'Dashboard', href: '/teacher', icon: '📊' },
    { label: 'My Classes', href: '/teacher/classes', icon: '📚' },
    { label: 'Students', href: '/teacher/students', icon: '🎓' },
    { label: 'Attendance', href: '/teacher/attendance', icon: '📅' },
    { label: 'Assignments', href: '/teacher/assignments', icon: '📝' },
    { label: 'Grades', href: '/teacher/grades', icon: '📊' },
  ],
  student: [
    { label: 'Dashboard', href: '/student', icon: '📊' },
    { label: 'My Classes', href: '/student/classes', icon: '📚' },
    { label: 'Assignments', href: '/student/assignments', icon: '📝' },
    { label: 'Grades', href: '/student/grades', icon: '📊' },
    { label: 'Attendance', href: '/student/attendance', icon: '📅' },
    { label: 'Schedule', href: '/student/schedule', icon: '🗓️' },
  ],
};

export default function Sidebar({ userRole }: SidebarProps) {
  const items = menuItems[userRole];

  return (
    <div className="bg-gray-800 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out">
      {/* Sidebar Header */}
      <div className="flex items-center space-x-4 px-4">
        <span className="text-2xl font-semibold capitalize">
          {userRole} Portal
        </span>
      </div>

      {/* Navigation */}
      <nav className="space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center space-x-3 px-4 py-2.5 text-sm hover:bg-gray-700 rounded-lg transition duration-200"
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}