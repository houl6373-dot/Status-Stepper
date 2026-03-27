import { Search, Plus, Filter, Briefcase, Building2, Rocket, Palette, Zap, Eye } from 'lucide-react';
import { LEADS } from '../constants';

const ICON_MAP: Record<string, any> = {
  Briefcase,
  Building2,
  Rocket,
  Palette,
  Zap,
  Eye,
};

export default function LeadPool() {
  return (
    <aside className="fixed left-20 top-0 h-screen w-[320px] bg-white border-r border-slate-200 z-30 flex flex-col">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">Lead Pool</h2>
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">99+</span>
          </div>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
            <Plus size={16} />
          </button>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-lg text-xs focus:ring-1 focus:ring-primary/20 placeholder:text-slate-400" 
              placeholder="Search leads..." 
              type="text"
            />
          </div>
          <button className="p-2 bg-slate-100 rounded-lg text-slate-500 hover:bg-slate-200">
            <Filter size={16} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto lead-list-scroll px-3 pb-6">
        <div className="space-y-1">
          {LEADS.map((lead) => {
            const Icon = ICON_MAP[lead.icon] || Briefcase;
            return (
              <div 
                key={lead.id}
                className={`p-3 rounded-xl cursor-pointer transition-colors group ${
                  lead.active 
                    ? 'bg-blue-50 border border-blue-100' 
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    lead.active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-sm font-semibold truncate ${
                      lead.active ? 'text-primary' : 'text-slate-900'
                    }`}>
                      {lead.name}
                    </h4>
                    <p className={`text-[10px] mt-0.5 ${
                      lead.active ? 'text-primary/70' : 'text-slate-400'
                    }`}>
                      {lead.company}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className={`text-[10px] ${
                    lead.active ? 'text-primary/60' : 'text-slate-500'
                  }`}>
                    {lead.phone}
                  </span>
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase ${
                    lead.active 
                      ? 'bg-primary text-white shadow-sm shadow-primary/20' 
                      : 'bg-blue-50 text-blue-600'
                  }`}>
                    {lead.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
