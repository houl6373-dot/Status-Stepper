import { Factory, Package } from 'lucide-react';
import { RELATED_CONTACTS } from '../constants';

export default function InfoSection() {
  return (
    <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
      {/* Customer Information */}
      <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0px_24px_48px_-12px_rgba(25,28,30,0.04)]">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h2 className="text-[1.125rem] font-semibold text-on-surface">Customer Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Customer Industry</span>
            <div className="flex items-center gap-2 text-[0.875rem]">
              <Factory className="text-primary" size={18} />
              <span className="text-on-surface">Automotive Manufacturing</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Product Line</span>
            <div className="flex items-center gap-2 text-[0.875rem]">
              <Package className="text-primary" size={18} />
              <span className="text-on-surface">Engine Components & Chassis</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Website URL</span>
            <p className="text-[0.875rem] text-primary underline decoration-primary/30 cursor-pointer">www.metro-indonesia.com</p>
          </div>
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Registration Date</span>
            <p className="text-[0.875rem] text-on-surface">Oct 12, 2023</p>
          </div>
        </div>
        
        <div className="h-px bg-outline-variant/10 my-10"></div>
        
        <div className="flex items-center gap-3 mb-10">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h2 className="text-[1.125rem] font-semibold text-on-surface">Lead Information</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Lead Source</span>
            <p className="text-[0.875rem] text-on-surface">Direct Inquiry / Web Form</p>
          </div>
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Account Owner</span>
            <p className="text-[0.875rem] text-on-surface">Kristi Sipes</p>
          </div>
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Status</span>
            <div className="flex items-center gap-2 text-[0.875rem]">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span className="text-on-surface">To Allocated</span>
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Last Interaction</span>
            <p className="text-[0.875rem] text-on-surface">Today, 10:45 AM</p>
          </div>
        </div>
      </div>

      {/* Related Leads Table */}
      <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0px_24px_48px_-12px_rgba(25,28,30,0.04)]">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-primary rounded-full"></div>
            <h2 className="text-[1.125rem] font-semibold text-on-surface">Related Leads</h2>
          </div>
          <button className="text-primary text-sm font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-high rounded-lg">
              <tr>
                <th className="py-3 px-4 text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant rounded-l-lg">Contact Name</th>
                <th className="py-3 px-4 text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Role</th>
                <th className="py-3 px-4 text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">Priority</th>
                <th className="py-3 px-4 text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant rounded-r-lg">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-transparent">
              {RELATED_CONTACTS.map((contact) => (
                <tr key={contact.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-primary">
                        {contact.initials}
                      </div>
                      <span className="text-sm font-medium text-on-surface">{contact.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-on-surface-variant">{contact.role}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 text-[0.625rem] font-bold rounded ${
                      contact.priority === 'HIGH' 
                        ? 'bg-error-container text-on-error-container' 
                        : contact.priority === 'MEDIUM'
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-surface-container-highest text-on-surface-variant'
                    }`}>
                      {contact.priority}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-on-surface-variant">{contact.engagement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
