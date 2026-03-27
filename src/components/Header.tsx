import { Search, Bell, HelpCircle, LayoutGrid } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-[400px] right-0 h-16 bg-slate-50/70 backdrop-blur-xl flex justify-between items-center px-8 z-40 border-b border-slate-200/50">
      <div className="flex items-center gap-6">
        <span className="text-lg font-semibold tracking-tight text-slate-900">Curator CRM</span>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            className="pl-10 pr-4 py-2 bg-slate-200/50 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-primary/20" 
            placeholder="Search accounts or leads..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <LayoutGrid size={20} />
        </button>
        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
        <img 
          alt="profile" 
          className="w-8 h-8 rounded-full border border-slate-200" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8WjihgQlh3sOv9xZc7OHfofCDoHslx8oY0rBzLSpdYiabOlt_pe5JnILeol9bvztDfV4JlVeWh_vmGtdhCMunU7pCM0243uK_JghYN7UTrvHsB7Nbo-nGMOhuVB1SCAeFKSB2Bc5GTBl-Daf5EnGz1rZzQ6Wvfcy3F_v5gGG5F4aPCD_1YIPzTZ9uu04rI3jgqa8P8C-mSRwnHMxmK8QRsuIL2oKkOJWgUn8stSkgAjSjOf0a1xIOJ5xtce4wmgU1kWnbNMUW7xw5"
          referrerPolicy="no-referrer"
        />
      </div>
    </header>
  );
}
