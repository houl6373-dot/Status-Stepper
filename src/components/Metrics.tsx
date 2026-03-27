import { METRICS } from '../constants';

export default function Metrics() {
  return (
    <section className="flex gap-8 mb-8 overflow-x-auto pb-2">
      {METRICS.map((metric, index) => (
        <div key={metric.label} className="flex items-center gap-8">
          <div className="flex flex-col">
            <span className={`text-[2.25rem] font-semibold leading-tight ${metric.isPrimary ? 'text-primary' : 'text-on-surface'}`}>
              {metric.value}
            </span>
            <span className="text-[0.6875rem] font-semibold uppercase tracking-widest text-on-surface-variant">
              {metric.label}
            </span>
          </div>
          {index < METRICS.length - 1 && (
            <div className="w-px h-12 bg-outline-variant/30 self-center"></div>
          )}
        </div>
      ))}
    </section>
  );
}
