import { Building2, User, MapPin } from 'lucide-react';

export default function ClientHeader() {
  return (
    <section className="bg-surface-container-low rounded-xl p-6 mb-8 flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Building2 size={32} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-xl font-semibold text-on-surface">Metro Indonesia</h1>
              <span className="px-3 py-0.5 bg-secondary-container text-on-secondary-container text-[0.6875rem] font-bold rounded-full">
                Normal Cooperation
              </span>
            </div>
            <div className="flex items-center gap-4 text-sm text-on-surface-variant">
              <div className="flex items-center gap-1">
                <User size={16} />
                <span>Owner: Kristi Sipes</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                <span>Jakarta, ID</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white text-on-surface border border-outline-variant/20 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Edit Details
          </button>
          <button className="px-6 py-2 bg-gradient-to-br from-primary to-primary-container text-white rounded-lg text-sm font-semibold shadow-md shadow-primary/10 hover:opacity-90 transition-opacity">
            Contact Client
          </button>
        </div>
      </div>
      
      {/* Status Stepper */}
      <div className="flex w-full gap-1">
        <div className="flex-1 h-10 flex items-center justify-center bg-primary text-white font-semibold text-xs chevron-stepper-first">
          To allocated
        </div>
        <div className="flex-1 h-10 flex items-center justify-center bg-surface-container-high text-on-surface-variant font-medium text-xs chevron-stepper">
          To Followed
        </div>
        <div className="flex-1 h-10 flex items-center justify-center bg-surface-container-high text-on-surface-variant font-medium text-xs chevron-stepper">
          Following
        </div>
        <div className="flex-1 h-10 flex items-center justify-center bg-surface-container-high text-on-surface-variant font-medium text-xs chevron-stepper">
          Set MQL
        </div>
        <div className="flex-1 h-10 flex items-center justify-center bg-surface-container-high text-on-surface-variant font-medium text-xs chevron-stepper">
          Invalid
        </div>
      </div>
    </section>
  );
}
