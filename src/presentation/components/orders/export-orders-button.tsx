'use client';

import React from 'react';
import { Download } from 'lucide-react';

interface ExportOrder {
  trackingCode: string; senderName: string; receiverName: string; receiverPhone: string;
  receiverProvince: string; receiverDistrict: string; weightGram: number; codAmount: number;
  shippingFee: number; currentStatus: string; deliveryAttempts: number; createdAt: string;
  currentHubName?: string | null; assignedShipperName?: string | null;
}

const columns: Array<[keyof ExportOrder, string]> = [
  ['trackingCode','Mã vận đơn'],['senderName','Người gửi'],['receiverName','Người nhận'],
  ['receiverPhone','SĐT người nhận'],['receiverProvince','Tỉnh/Thành'],['receiverDistrict','Quận/Huyện'],
  ['weightGram','Khối lượng (g)'],['codAmount','COD (VND)'],['shippingFee','Phí vận chuyển (VND)'],
  ['currentStatus','Trạng thái'],['deliveryAttempts','Số lần phát'],['currentHubName','Bưu cục'],
  ['assignedShipperName','Shipper'],['createdAt','Ngày tạo'],
];
function csvCell(value: unknown): string {
  const text = value == null ? '' : value instanceof Date ? value.toISOString() : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}
export function ExportOrdersButton({ orders }: { orders: ExportOrder[] }) {
  const exportCsv = () => {
    const rows = [columns.map(([, label]) => csvCell(label)).join(','),
      ...orders.map((order) => columns.map(([key]) => csvCell(order[key])).join(','))];
    const blob = new Blob(['\\uFEFF' + rows.join('\\r\\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'danh-sach-don-hang-' + new Date().toISOString().slice(0,10) + '.csv';
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
  };
  return <button type="button" onClick={exportCsv} disabled={orders.length === 0}
    className="flex items-center gap-1.5 rounded border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
    <Download className="w-3.5 h-3.5" /> Xuất CSV ({orders.length})
  </button>;
}
