import React, { useState } from 'react';
import {
    CreditCard,
    Wallet,
    ShieldCheck,
    ChevronLeft,
    Clock,
    Armchair,
    Receipt,
    Tag,
    UtensilsCrossed,
    TicketPercent,
    CheckCircle,
    X,
    QrCode,
    Smartphone,
} from 'lucide-react';

// Biaya layanan tetap (fixed service fee)
const SERVICE_FEE = 5000;

import { VALID_COUPONS } from '../data/constants';

/**
 * PaymentSummary - Halaman checkout / pembayaran
 *
 * Props:
 * - movie: objek film
 * - showtime: string jam tayang terpilih
 * - seats: array nomor kursi terpilih
 * - foodOrders: array pesanan makanan [ { name, emoji, price, qty, subtotal } ]
 * - onPaymentSuccess: callback(transactionData) saat pembayaran berhasil
 * - onBack: callback kembali ke halaman sebelumnya
 */
export default function PaymentSummary({
    movie,
    showtime,
    seats,
    foodOrders = [],
    onPaymentSuccess,
    onBack,
}) {
    // --- STATE KUPON ---
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState(null); // { code, type, value, label }
    const [couponError, setCouponError] = useState('');

    // --- STATE PAYMENT METHOD ---
    const [selectedPayment, setSelectedPayment] = useState('card');

    // --- KALKULASI HARGA ---
    const ticketTotal = seats.length * movie.price;
    const foodTotal = foodOrders.reduce((sum, item) => sum + item.subtotal, 0);
    const subtotalBeforeDiscount = ticketTotal + foodTotal;

    // Hitung diskon berdasarkan kupon
    let discountAmount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percent') {
            discountAmount = Math.round(
                (subtotalBeforeDiscount * appliedCoupon.value) / 100
            );
        } else {
            discountAmount = appliedCoupon.value;
        }
        // Diskon tidak boleh melebihi subtotal
        discountAmount = Math.min(discountAmount, subtotalBeforeDiscount);
    }

    const grandTotal = subtotalBeforeDiscount - discountAmount + SERVICE_FEE;

    // --- HANDLER KUPON ---
    const handleApplyCoupon = () => {
        const code = couponCode.trim().toUpperCase();
        if (!code) {
            setCouponError('Masukkan kode kupon terlebih dahulu');
            return;
        }
        const coupon = VALID_COUPONS[code];
        if (coupon) {
            setAppliedCoupon({ code, ...coupon });
            setCouponError('');
        } else {
            setCouponError('Kode kupon tidak valid atau sudah kadaluarsa');
            setAppliedCoupon(null);
        }
    };

    const handleRemoveCoupon = () => {
        setAppliedCoupon(null);
        setCouponCode('');
        setCouponError('');
    };

    // --- HANDLER BAYAR ---
    const handlePay = () => {
        const transaction = {
            id: `TRX-${Date.now().toString(36).toUpperCase()}`,
            movie,
            showtime,
            seats: [...seats],
            foodOrders: [...foodOrders],
            ticketTotal,
            foodTotal,
            coupon: appliedCoupon
                ? { code: appliedCoupon.code, label: appliedCoupon.label, amount: discountAmount }
                : null,
            discountAmount,
            serviceFee: SERVICE_FEE,
            grandTotal,
            paymentMethod: selectedPayment,
            date: new Date().toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            }),
            time: new Date().toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
            }),
        };
        onPaymentSuccess(transaction);
    };

    // Daftar metode pembayaran
    const paymentMethods = [
        {
            id: 'card',
            icon: <CreditCard size={16} />,
            iconBg: 'bg-blue-100 text-blue-600',
            label: 'Kartu Kredit / Debit',
            sub: 'Visa, Mastercard, JCB',
            activeBorder: 'border-blue-500 bg-blue-50/50',
            hoverBorder: 'hover:border-blue-300 hover:bg-blue-50/30',
        },
        {
            id: 'ewallet',
            icon: <Wallet size={16} />,
            iconBg: 'bg-green-100 text-green-600',
            label: 'Dompet Digital',
            sub: 'GoPay, OVO, DANA, ShopeePay',
            activeBorder: 'border-green-500 bg-green-50/50',
            hoverBorder: 'hover:border-green-300 hover:bg-green-50/30',
        },
        {
            id: 'qris',
            icon: <QrCode size={16} />,
            iconBg: 'bg-purple-100 text-purple-600',
            label: 'QRIS',
            sub: 'Scan QR — Semua bank & e-wallet',
            activeBorder: 'border-purple-500 bg-purple-50/50',
            hoverBorder: 'hover:border-purple-300 hover:bg-purple-50/30',
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 pb-36">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 p-4">
                    <button
                        onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition active:scale-90"
                    >
                        <ChevronLeft size={18} className="text-slate-700" />
                    </button>
                    <h1 className="font-bold text-slate-800 text-sm">Pembayaran</h1>
                </div>
            </div>

            <div className="p-4 space-y-3">
                {/* Detail Film */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                    <div className="flex gap-3">
                        <img
                            src={movie.poster}
                            alt={movie.title}
                            className="w-16 h-24 object-cover rounded-xl shadow-sm"
                        />
                        <div className="flex flex-col justify-center flex-1 min-w-0">
                            <h2 className="font-bold text-slate-800 text-base truncate mb-1">
                                {movie.title}
                            </h2>
                            <p className="text-xs text-gray-400 mb-2">{movie.genre}</p>
                            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                                <span className="flex items-center gap-1 bg-blue-50 text-blue-600 px-2 py-0.5 rounded-md font-medium">
                                    <Clock size={11} />
                                    {showtime} WIB
                                </span>
                                <span className="flex items-center gap-1 bg-purple-50 text-purple-600 px-2 py-0.5 rounded-md font-medium">
                                    <Armchair size={11} />
                                    {seats.join(', ')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* === KUPON DISKON (OPSIONAL) === */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                        <TicketPercent size={16} className="text-orange-500" />
                        Kupon Diskon
                        <span className="text-[10px] text-gray-400 font-normal ml-auto">
                            Opsional
                        </span>
                    </h3>

                    {appliedCoupon ? (
                        /* Kupon sudah diterapkan */
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-200">
                            <div className="p-1.5 bg-green-100 rounded-lg">
                                <CheckCircle size={16} className="text-green-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-green-700">
                                    {appliedCoupon.code}
                                </p>
                                <p className="text-[10px] text-green-600">
                                    Diskon {appliedCoupon.label} diterapkan! Hemat Rp{' '}
                                    {discountAmount.toLocaleString('id-ID')}
                                </p>
                            </div>
                            <button
                                onClick={handleRemoveCoupon}
                                className="w-7 h-7 rounded-lg bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 active:scale-90 transition-all"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ) : (
                        /* Input kupon */
                        <>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Masukkan kode kupon..."
                                    value={couponCode}
                                    onChange={(e) => {
                                        setCouponCode(e.target.value.toUpperCase());
                                        setCouponError('');
                                    }}
                                    onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                                    className="flex-1 px-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all placeholder:normal-case placeholder:font-sans"
                                />
                                <button
                                    onClick={handleApplyCoupon}
                                    className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl text-xs font-bold shadow-sm shadow-orange-200 active:scale-95 transition-all whitespace-nowrap"
                                >
                                    Pakai
                                </button>
                            </div>
                            {couponError && (
                                <p className="text-[11px] text-red-500 mt-1.5 flex items-center gap-1">
                                    <X size={10} />
                                    {couponError}
                                </p>
                            )}
                            <div className="mt-2 flex flex-wrap gap-1.5">
                                {['DISKON10', 'BIOSKOPRAMA', 'HEMAT5K'].map((code) => (
                                    <button
                                        key={code}
                                        onClick={() => {
                                            setCouponCode(code);
                                            setCouponError('');
                                        }}
                                        className="text-[10px] px-2 py-1 bg-orange-50 text-orange-600 rounded-lg font-mono font-semibold border border-orange-100 hover:bg-orange-100 active:scale-95 transition-all"
                                    >
                                        {code}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Rincian Harga */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                        <Receipt size={16} className="text-blue-500" />
                        Rincian Harga
                    </h3>
                    <div className="space-y-2.5 text-sm">
                        {/* Tiket */}
                        <div className="flex justify-between text-gray-500">
                            <span className="flex items-center gap-1.5">
                                <Tag size={12} className="text-gray-400" />
                                Tiket ({seats.length}x @ Rp{' '}
                                {movie.price.toLocaleString('id-ID')})
                            </span>
                            <span className="font-medium text-slate-700">
                                Rp {ticketTotal.toLocaleString('id-ID')}
                            </span>
                        </div>

                        {/* Makanan/Minuman (jika ada) */}
                        {foodOrders.length > 0 && (
                            <>
                                <div className="border-t border-gray-100 pt-2">
                                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium mb-1.5 flex items-center gap-1">
                                        <UtensilsCrossed size={10} />
                                        Snack & Minuman
                                    </p>
                                </div>
                                {foodOrders.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex justify-between text-gray-500"
                                    >
                                        <span className="flex items-center gap-1.5">
                                            <span className="text-sm">{item.emoji}</span>
                                            {item.name} x{item.qty}
                                        </span>
                                        <span className="font-medium text-slate-700">
                                            Rp {item.subtotal.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                ))}
                            </>
                        )}

                        {/* Diskon (jika ada kupon) */}
                        {appliedCoupon && discountAmount > 0 && (
                            <div className="flex justify-between text-green-600">
                                <span className="flex items-center gap-1.5">
                                    <TicketPercent size={12} />
                                    Diskon ({appliedCoupon.code})
                                </span>
                                <span className="font-medium">
                                    -Rp {discountAmount.toLocaleString('id-ID')}
                                </span>
                            </div>
                        )}

                        {/* Biaya Layanan */}
                        <div className="flex justify-between text-gray-500">
                            <span className="flex items-center gap-1.5">
                                <ShieldCheck size={12} className="text-gray-400" />
                                Biaya Layanan
                            </span>
                            <span className="font-medium text-slate-700">
                                Rp {SERVICE_FEE.toLocaleString('id-ID')}
                            </span>
                        </div>

                        {/* Total */}
                        <div className="border-t border-dashed border-gray-200 pt-2.5 flex justify-between">
                            <span className="font-bold text-slate-800">Total</span>
                            <div className="text-right">
                                {appliedCoupon && (
                                    <span className="text-xs text-gray-400 line-through block">
                                        Rp{' '}
                                        {(subtotalBeforeDiscount + SERVICE_FEE).toLocaleString(
                                            'id-ID'
                                        )}
                                    </span>
                                )}
                                <span className="font-extrabold text-blue-600 text-lg">
                                    Rp {grandTotal.toLocaleString('id-ID')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Metode Pembayaran */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                    <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                        <Wallet size={16} className="text-blue-500" />
                        Metode Pembayaran
                    </h3>
                    <div className="space-y-2">
                        {paymentMethods.map((method) => (
                            <label
                                key={method.id}
                                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${selectedPayment === method.id
                                    ? `border-2 ${method.activeBorder}`
                                    : `border border-gray-200 ${method.hoverBorder}`
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={selectedPayment === method.id}
                                    onChange={() => setSelectedPayment(method.id)}
                                    className="accent-blue-500 w-4 h-4"
                                />
                                <div className={`p-1.5 rounded-lg ${method.iconBg}`}>
                                    {method.icon}
                                </div>
                                <div>
                                    <span className="text-sm font-semibold text-slate-700 block">
                                        {method.label}
                                    </span>
                                    <span className="text-[10px] text-gray-400">
                                        {method.sub}
                                    </span>
                                </div>
                            </label>
                        ))}
                    </div>

                    {/* QRIS Preview (jika dipilih) */}
                    {selectedPayment === 'qris' && (
                        <div className="mt-3 p-3 bg-purple-50 rounded-xl border border-purple-100 flex items-center gap-3 animate-fadeIn">
                            <div className="flex-shrink-0 w-14 h-14 bg-white rounded-lg border border-purple-200 flex items-center justify-center">
                                <QrCode size={28} className="text-purple-600" />
                            </div>
                            <div className="text-xs text-purple-700">
                                <p className="font-semibold mb-0.5">Bayar via QRIS</p>
                                <p className="text-[10px] text-purple-500">
                                    Kode QR akan ditampilkan setelah klik "Bayar Sekarang".
                                    Scan menggunakan aplikasi bank atau e-wallet apapun.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Jaminan Keamanan */}
                <div className="flex items-center gap-2.5 p-3 bg-emerald-50 rounded-xl text-xs text-emerald-700 font-medium border border-emerald-100">
                    <ShieldCheck size={16} className="flex-shrink-0" />
                    <span>Transaksi aman & terenkripsi 256-bit SSL</span>
                </div>
            </div>

            {/* Tombol Bayar Fixed Bottom */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 p-4 z-20 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]">
                <div className="flex items-center justify-between mb-2">
                    <div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium block">
                            Total Pembayaran
                        </span>
                        {appliedCoupon && (
                            <span className="text-[10px] text-green-600 font-medium">
                                Hemat Rp {discountAmount.toLocaleString('id-ID')}
                            </span>
                        )}
                    </div>
                    <span className="text-lg font-extrabold text-blue-600">
                        Rp {grandTotal.toLocaleString('id-ID')}
                    </span>
                </div>
                <button
                    onClick={handlePay}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200/50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                    {selectedPayment === 'qris' && <QrCode size={16} />}
                    {selectedPayment === 'qris'
                        ? 'Bayar dengan QRIS'
                        : 'Bayar Sekarang'}
                </button>
            </div>
        </div>
    );
}
