import React, { useState } from 'react';
import {
    Printer,
    CheckCircle,
    Clock,
    Armchair,
    MapPin,
    CalendarDays,
    Home,
    Download,
} from 'lucide-react';

/**
 * TicketCard - Komponen halaman sukses dengan fitur cetak nota & tiket
 *
 * Props:
 * - transaction: objek data transaksi lengkap
 * - onGoHome: callback untuk kembali ke beranda
 */
export default function TicketCard({ transaction, onGoHome }) {
    // Mode cetak: null | 'receipt' | 'ticket'
    const [printMode, setPrintMode] = useState(null);

    /**
     * FUNGSI CETAK:
     * 1. Set printMode agar @media print hanya menampilkan area yang dipilih
     * 2. Tunggu render selesai (setTimeout 100ms)
     * 3. Panggil window.print()
     * 4. Reset printMode setelah dialog print ditutup
     */
    const handlePrint = (mode) => {
        setPrintMode(mode);
        setTimeout(() => {
            window.print();
            setPrintMode(null);
        }, 100);
    };

    // Dummy barcode generator — garis vertikal CSS
    const DummyBarcode = () => (
        <div className="flex items-end justify-center gap-[1px] h-10 mt-2">
            {Array.from({ length: 40 }, (_, i) => (
                <div
                    key={i}
                    className="bg-slate-800"
                    style={{
                        width: Math.random() > 0.5 ? '2px' : '1px',
                        height: `${24 + Math.random() * 16}px`,
                    }}
                />
            ))}
        </div>
    );

    // Dummy QR code generator — grid pola kotak CSS
    const DummyQR = () => (
        <div className="inline-grid grid-cols-8 gap-[2px] p-1.5 bg-white rounded-lg border border-gray-200">
            {Array.from({ length: 64 }, (_, i) => (
                <div
                    key={i}
                    className={`w-2.5 h-2.5 rounded-sm ${Math.random() > 0.4 ? 'bg-slate-800' : 'bg-white'
                        }`}
                />
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            {/* Area yang ditampilkan di layar (disembunyikan saat print) */}
            <div className="no-print">
                {/* Header Sukses */}
                <div className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 text-white px-4 pt-14 pb-10 text-center rounded-b-[2rem]">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 animate-bounceIn border border-white/30">
                        <CheckCircle size={44} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-extrabold mb-1">
                        Pembayaran Berhasil!
                    </h1>
                    <p className="text-green-100 text-sm font-mono">
                        {transaction.id}
                    </p>
                </div>

                {/* Ringkasan Transaksi */}
                <div className="px-4 -mt-5">
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                        <div className="flex gap-3 mb-4">
                            <img
                                src={transaction.movie.poster}
                                alt={transaction.movie.title}
                                className="w-14 h-20 object-cover rounded-xl shadow-sm"
                            />
                            <div className="flex-1 min-w-0">
                                <h2 className="font-bold text-slate-800 text-sm truncate mb-2">
                                    {transaction.movie.title}
                                </h2>
                                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-gray-500">
                                    <span className="flex items-center gap-1.5">
                                        <CalendarDays size={11} className="text-blue-400" />
                                        {transaction.date}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Clock size={11} className="text-blue-400" />
                                        {transaction.showtime} WIB
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Armchair size={11} className="text-blue-400" />
                                        {transaction.seats.join(', ')}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin size={11} className="text-blue-400" />
                                        Studio 1
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between items-center">
                            <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">
                                Total Dibayar
                            </span>
                            <span className="text-lg font-extrabold text-blue-600">
                                Rp {transaction.grandTotal.toLocaleString('id-ID')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Tombol Aksi */}
                <div className="px-4 mt-4 space-y-2.5">
                    <button
                        onClick={() => handlePrint('receipt')}
                        className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-slate-700 py-3 rounded-2xl font-semibold text-sm hover:bg-gray-50 active:scale-[0.98] transition-all shadow-sm"
                    >
                        <Printer size={16} />
                        Cetak Nota Pembayaran
                    </button>
                    <button
                        onClick={() => handlePrint('ticket')}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-semibold text-sm shadow-lg shadow-blue-200/50 active:scale-[0.98] transition-all"
                    >
                        <Download size={16} />
                        Cetak Tiket
                    </button>
                    <button
                        onClick={onGoHome}
                        className="w-full flex items-center justify-center gap-2 text-blue-600 py-3 rounded-2xl font-semibold text-sm hover:bg-blue-50 transition"
                    >
                        <Home size={16} />
                        Kembali ke Beranda
                    </button>
                </div>
            </div>

            {/* =====================================================
          AREA CETAK — hanya terlihat saat window.print()
          Dikendalikan oleh CSS @media print
          ===================================================== */}

            {/* === CETAK NOTA (RECEIPT) === */}
            {printMode === 'receipt' && (
                <div className="print-area hidden">
                    <div className="max-w-sm mx-auto p-6 font-mono text-sm">
                        <div className="text-center mb-4">
                            <h2 className="text-lg font-bold">🎬 BioskopRama</h2>
                            <p className="text-xs text-gray-500">
                                Jl. Pendidikan No. 1, Indonesia
                            </p>
                            <p className="text-xs text-gray-500">Telp: (021) 123-4567</p>
                        </div>
                        <div className="border-t border-dashed border-gray-400 my-3" />
                        <p className="text-xs text-gray-500 mb-2">
                            {transaction.date} | {transaction.time}
                        </p>
                        <p className="text-xs text-gray-500 mb-3">
                            No: {transaction.id}
                        </p>
                        <div className="border-t border-dashed border-gray-400 my-3" />
                        <table className="w-full text-xs mb-3">
                            <tbody>
                                <tr>
                                    <td className="py-1 font-bold">Film</td>
                                    <td className="py-1 text-right">
                                        {transaction.movie.title}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-1">Jam Tayang</td>
                                    <td className="py-1 text-right">
                                        {transaction.showtime} WIB
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-1">Kursi</td>
                                    <td className="py-1 text-right">
                                        {transaction.seats.join(', ')}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-1">Studio</td>
                                    <td className="py-1 text-right">Studio 1</td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="border-t border-dashed border-gray-400 my-3" />
                        <table className="w-full text-xs">
                            <tbody>
                                <tr>
                                    <td className="py-1">
                                        Tiket x{transaction.seats.length}
                                    </td>
                                    <td className="py-1 text-right">
                                        Rp {transaction.ticketTotal.toLocaleString('id-ID')}
                                    </td>
                                </tr>
                                {/* Makanan/minuman jika ada */}
                                {transaction.foodOrders && transaction.foodOrders.length > 0 && (
                                    transaction.foodOrders.map((item) => (
                                        <tr key={item.id}>
                                            <td className="py-1">
                                                {item.emoji} {item.name} x{item.qty}
                                            </td>
                                            <td className="py-1 text-right">
                                                Rp {item.subtotal.toLocaleString('id-ID')}
                                            </td>
                                        </tr>
                                    ))
                                )}
                                <tr>
                                    <td className="py-1">Biaya Layanan</td>
                                    <td className="py-1 text-right">
                                        Rp {transaction.serviceFee.toLocaleString('id-ID')}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="border-t border-dashed border-gray-400 my-3" />
                        <div className="flex justify-between font-bold text-sm">
                            <span>TOTAL</span>
                            <span>
                                Rp {transaction.grandTotal.toLocaleString('id-ID')}
                            </span>
                        </div>
                        <div className="border-t border-dashed border-gray-400 my-3" />
                        <div className="text-center text-xs text-gray-500 mt-4">
                            <p>Terima kasih telah menonton!</p>
                            <p>Selamat menikmati filmnya 🍿</p>
                        </div>
                        <DummyBarcode />
                    </div>
                </div>
            )}

            {/* === CETAK TIKET (per kursi) === */}
            {printMode === 'ticket' && (
                <div className="print-area hidden">
                    <div className="max-w-md mx-auto p-4 space-y-6">
                        {transaction.seats.map((seat) => (
                            <div
                                key={seat}
                                className="border-2 border-slate-800 rounded-xl overflow-hidden"
                                style={{ pageBreakInside: 'avoid' }}
                            >
                                {/* Header Tiket */}
                                <div className="bg-slate-800 text-white p-4 text-center">
                                    <h2 className="text-xl font-bold tracking-wider">
                                        🎬 BioskopRama
                                    </h2>
                                    <p className="text-xs text-gray-300 mt-1">
                                        CINEMA ADMISSION TICKET
                                    </p>
                                </div>

                                {/* Body Tiket */}
                                <div className="p-4">
                                    <h3 className="text-lg font-bold text-slate-800 mb-3 text-center">
                                        {transaction.movie.title}
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                                        <div>
                                            <p className="text-gray-400 text-xs">TANGGAL</p>
                                            <p className="font-bold text-slate-700">
                                                {transaction.date}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs">JAM</p>
                                            <p className="font-bold text-slate-700">
                                                {transaction.showtime} WIB
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs">STUDIO</p>
                                            <p className="font-bold text-slate-700">Studio 1</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-xs">KURSI</p>
                                            <p className="font-bold text-2xl text-blue-600">
                                                {seat}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Dashed separator */}
                                    <div className="border-t border-dashed border-gray-300 my-3" />

                                    <div className="flex items-end justify-between">
                                        <div>
                                            <p className="text-gray-400 text-xs">BOOKING ID</p>
                                            <p className="font-mono text-sm font-bold text-slate-700">
                                                {transaction.id}
                                            </p>
                                        </div>
                                        <DummyQR />
                                    </div>

                                    <DummyBarcode />
                                    <p className="text-center text-[10px] text-gray-400 mt-1 font-mono">
                                        {transaction.id}-{seat}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
