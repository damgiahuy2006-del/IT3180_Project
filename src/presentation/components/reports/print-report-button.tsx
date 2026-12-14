'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export function PrintReportButton({ label = 'In báo cáo' }: { label?: string }) {
  return <button type="button" onClick={() => window.print()}
    className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 print:hidden">
    <Printer className="h-4 w-4" />{label}
  </button>;
}
