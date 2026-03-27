import Sidebar from './components/Sidebar';
import LeadPool from './components/LeadPool';
import Header from './components/Header';
import Metrics from './components/Metrics';
import ClientHeader from './components/ClientHeader';
import Timeline from './components/Timeline';
import InfoSection from './components/InfoSection';
import { MapPin } from 'lucide-react';

export default function App() {
  return (
    <div className="bg-surface font-sans text-on-surface antialiased overflow-hidden min-h-screen">
      <Sidebar />
      <LeadPool />
      <Header />
      
      <main className="ml-[400px] mt-16 p-8 h-[calc(100vh-64px)] overflow-y-auto">
        <Metrics />
        <ClientHeader />
        
        {/* Sub-Navigation Tabs */}
        <nav className="flex gap-8 mb-8 border-b border-outline-variant/10">
          <button className="pb-4 text-sm font-semibold text-primary border-b-2 border-primary">Overview</button>
          <button className="pb-4 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">Follow-up Records</button>
          <button className="pb-4 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">Opportunity</button>
          <button className="pb-4 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">Related Leads</button>
          <button className="pb-4 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">Related Qualified Leads</button>
          <button className="pb-4 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors">Timeline</button>
        </nav>

        <div className="grid grid-cols-12 gap-8">
          <InfoSection />
          
          <div className="col-span-12 lg:col-span-4">
            <Timeline />
          </div>
        </div>

        {/* Map Context Section */}
        <section className="py-12">
          <div className="bg-surface-container-low rounded-xl overflow-hidden h-[300px] relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
            <img 
              alt="Jakarta map" 
              className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-transform duration-[2000ms]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCV5eslq6e4FkoYQw-yb0IfbEyPSu1gfZ5j_LHagZ2gmnzup-8LIoSuata73htdn-1BdB1RvTv6cKoPESWmK4JAZKZXo3xNNLuwUGzeGk7Bs776nhASI770nAr6cqhRe0lwyYb8eYmr3cqTMueWgg5eQSf3TXeFSwT4XRUaiHrC8rjCva6fTkhN3pxf6AVlBecOrzW0hW-ZKfNkWLJy2hjz9Y6WT0V36hrid12D3E0H6tgWsJyGo5cEFLkCShzTMM3zsVZk9pMFqlL"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-8 z-20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-xl">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface">Regional Headquarters</h4>
                  <p className="text-xs text-on-surface-variant">SCBD, Sudirman Central Business District, Jakarta</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
