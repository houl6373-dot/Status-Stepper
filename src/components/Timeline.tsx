import { Plus } from 'lucide-react';
import { FOLLOW_UP_RECORDS } from '../constants';

export default function Timeline() {
  return (
    <div className="glass-panel border border-outline-variant/10 rounded-xl p-8 sticky top-0 shadow-[0px_24px_48px_-12px_rgba(25,28,30,0.04)]">
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h2 className="text-[1.125rem] font-semibold text-on-surface">Follow-up Records</h2>
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-full bg-primary text-white hover:shadow-lg hover:shadow-primary/20 transition-all">
          <Plus size={16} />
        </button>
      </div>
      
      <div className="space-y-6">
        {FOLLOW_UP_RECORDS.map((record) => (
          <div 
            key={record.id}
            className={`relative pl-6 border-l-2 transition-colors pb-6 ${
              record.active ? 'border-primary' : 'border-primary/20 hover:border-primary'
            }`}
          >
            <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 ${
              record.active ? 'border-primary' : 'border-slate-300'
            }`}></div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-sm font-semibold text-on-surface">{record.title}</h3>
              <span className={`text-[0.625rem] font-bold px-2 py-0.5 rounded ${
                record.status === 'BD Following' 
                  ? 'bg-tertiary-fixed-dim/20 text-tertiary' 
                  : record.status === 'To Opportunity'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-secondary-container text-primary'
              }`}>
                {record.status}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant mb-3 leading-relaxed">
              {record.description}
            </p>
            <div className="flex items-center justify-between text-[0.6875rem] text-on-surface-variant font-medium">
              <span>Followed by: {record.followedBy}</span>
              <span>{record.time}</span>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-10 py-3 bg-surface-container-low text-on-surface-variant text-[0.6875rem] font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container-high transition-colors">
        View Complete Timeline
      </button>
    </div>
  );
}
