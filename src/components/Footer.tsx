export function Footer() {
  return (
    <footer className="bg-salento-dark text-white border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-white">SALENTO</span>
              <span className="font-serif italic text-lg text-salento-gold">DREAM</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Incoming VET & Staff Mobility Support Provider | Sud Salento, Puglia, Italy
            </p>
          </div>
          <div className="text-xs text-slate-400 text-center md:text-right">
            <p>© 2026 Salento Dream. All rights reserved.</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Strict Adherence to Erasmus+ Quality Standards
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
