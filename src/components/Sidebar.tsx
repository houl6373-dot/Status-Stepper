import { 
  LayoutDashboard, 
  UserSearch, 
  Calendar, 
  Handshake, 
  BarChart3, 
  Settings, 
  HelpCircle 
} from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="fixed left-0 h-screen w-20 flex flex-col bg-slate-100 border-r border-slate-200/20 z-50">
      <div className="flex flex-col items-center py-8 gap-y-6 h-full">
        <div className="mb-4">
          <img 
            alt="logo" 
            className="w-10 h-10 rounded-xl shadow-sm" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvSCfS82iYgLspmAkm07YMeb2YW2WaXQbOkOyDnKy0F7monhmUrJnBczKdA-ZmNJjYr5Y8srxcxnfWfEvV6YblYooDtqWRGrjBHa3Azwh_CEoBntDfSoy84RzChzifTa2J_HDCeu6TQKieQhABGckj96EMJvbhtHQrHEPwrVrJC3IqSinuT_aYs1Z8Wz-TCqXGn-daTOjmHxwfbSU77UUzot4WjrAMzywFIfKUPBbxf9cTABq3-4btbyZEmwFH-zyjoGdAOIvK4zn0"
            referrerPolicy="no-referrer"
          />
        </div>
        <nav className="flex flex-col gap-y-4 flex-1">
          <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-all duration-300">
            <LayoutDashboard size={24} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center text-blue-600 bg-white rounded-l-xl shadow-sm transition-all duration-300">
            <UserSearch size={24} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-all duration-300">
            <Calendar size={24} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-all duration-300">
            <Handshake size={24} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-all duration-300">
            <BarChart3 size={24} />
          </button>
        </nav>
        <div className="flex flex-col gap-y-4 mt-auto">
          <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-all duration-300">
            <Settings size={24} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-blue-500 transition-all duration-300">
            <HelpCircle size={24} />
          </button>
        </div>
      </div>
    </aside>
  );
}
