import React, { useState } from 'react';
import {
    ChevronLeft,
    Popcorn,
    CupSoda,
    Plus,
    Minus,
    ShoppingBag,
    ChevronRight,
    Cookie,
    IceCreamCone,
} from 'lucide-react';

import { FOOD_ITEMS } from '../data/constants';

/**
 * FoodMenu - Komponen pemilihan makanan/minuman (opsional)
 *
 * Props:
 * - movie: objek film
 * - showtime: string jam tayang terpilih
 * - seats: array kursi terpilih
 * - onProceed: callback(foodOrders) untuk lanjut ke pembayaran
 * - onBack: callback kembali ke seat selection
 */
export default function FoodMenu({ movie, showtime, seats, onProceed, onBack }) {
    // State: { [itemId]: jumlah }
    const [orders, setOrders] = useState({});

    // Tambah qty item
    const addItem = (itemId) => {
        setOrders((prev) => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1,
        }));
    };

    // Kurangi qty item
    const removeItem = (itemId) => {
        setOrders((prev) => {
            const newQty = (prev[itemId] || 0) - 1;
            if (newQty <= 0) {
                const { [itemId]: _, ...rest } = prev;
                return rest;
            }
            return { ...prev, [itemId]: newQty };
        });
    };

    // Hitung total item dipesan
    const totalItems = Object.values(orders).reduce((sum, qty) => sum + qty, 0);

    // Hitung total harga makanan
    const foodTotal = Object.entries(orders).reduce((sum, [id, qty]) => {
        const item = FOOD_ITEMS.find((f) => f.id === id);
        return sum + (item ? item.price * qty : 0);
    }, 0);

    // Konversi orders ke array untuk dikirim ke payment
    const getOrderList = () => {
        return Object.entries(orders)
            .filter(([, qty]) => qty > 0)
            .map(([id, qty]) => {
                const item = FOOD_ITEMS.find((f) => f.id === id);
                return {
                    id: item.id,
                    name: item.name,
                    emoji: item.emoji,
                    price: item.price,
                    qty,
                    subtotal: item.price * qty,
                };
            });
    };

    // Filter makanan dan minuman
    const foodItems = FOOD_ITEMS.filter((i) => i.category === 'food');
    const drinkItems = FOOD_ITEMS.filter((i) => i.category === 'drink');
    const comboItems = FOOD_ITEMS.filter((i) => i.category === 'combo');

    const renderItem = (item) => {
        const qty = orders[item.id] || 0;
        return (
            <div
                key={item.id}
                className={`bg-white rounded-xl border p-3 flex items-center gap-3 transition-all duration-200 ${qty > 0
                    ? 'border-blue-200 shadow-sm bg-blue-50/30'
                    : 'border-gray-100'
                    }`}
            >
                {/* Emoji icon */}
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {item.emoji}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-800 text-sm">{item.name}</h4>
                    <p className="text-[10px] text-gray-400">{item.description}</p>
                    <p className="text-xs font-bold text-blue-600 mt-0.5">
                        Rp {item.price.toLocaleString('id-ID')}
                    </p>
                </div>
                {/* Qty Controls */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                    {qty > 0 ? (
                        <>
                            <button
                                onClick={() => removeItem(item.id)}
                                className="w-7 h-7 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 active:scale-90 transition-all"
                            >
                                <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm font-bold text-slate-700">
                                {qty}
                            </span>
                            <button
                                onClick={() => addItem(item.id)}
                                className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 active:scale-90 transition-all"
                            >
                                <Plus size={14} />
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => addItem(item.id)}
                            className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-xs font-semibold hover:bg-blue-100 active:scale-95 transition-all flex items-center gap-1"
                        >
                            <Plus size={12} />
                            Tambah
                        </button>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-44">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 p-4">
                    <button
                        onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition active:scale-90"
                    >
                        <ChevronLeft size={18} className="text-slate-700" />
                    </button>
                    <div className="flex-1 min-w-0">
                        <h1 className="font-bold text-slate-800 text-sm">
                            Tambah Snack & Minuman
                        </h1>
                        <p className="text-[10px] text-gray-400">
                            Opsional — bisa langsung skip
                        </p>
                    </div>
                    {totalItems > 0 && (
                        <div className="flex items-center gap-1 bg-orange-50 text-orange-600 text-xs font-bold px-2.5 py-1 rounded-lg border border-orange-100">
                            <ShoppingBag size={12} />
                            {totalItems}
                        </div>
                    )}
                </div>
            </div>

            <div className="p-4 space-y-5">
                {/* Promo Banner */}
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-4 text-white flex items-center gap-3">
                    <div className="text-3xl">🍿</div>
                    <div className="flex-1">
                        <p className="font-bold text-sm">Combo Hemat!</p>
                        <p className="text-[10px] text-orange-100">
                            Popcorn Large + 2 Cola hanya Rp 55.000
                        </p>
                    </div>
                </div>

                {/* === COMBO === */}
                <div>
                    <h2 className="font-semibold text-slate-700 text-sm mb-2 flex items-center gap-2">
                        🎉 Paket Combo
                    </h2>
                    <div className="space-y-2">{comboItems.map(renderItem)}</div>
                </div>

                {/* === MAKANAN === */}
                <div>
                    <h2 className="font-semibold text-slate-700 text-sm mb-2 flex items-center gap-2">
                        🍿 Makanan
                    </h2>
                    <div className="space-y-2">{foodItems.map(renderItem)}</div>
                </div>

                {/* === MINUMAN === */}
                <div>
                    <h2 className="font-semibold text-slate-700 text-sm mb-2 flex items-center gap-2">
                        🥤 Minuman
                    </h2>
                    <div className="space-y-2">{drinkItems.map(renderItem)}</div>
                </div>
            </div>

            {/* === STICKY BOTTOM === */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 p-4 z-20 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] animate-slideUp">
                {totalItems > 0 && (
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                            {totalItems} item snack
                        </span>
                        <span className="text-base font-extrabold text-orange-600">
                            + Rp {foodTotal.toLocaleString('id-ID')}
                        </span>
                    </div>
                )}
                <div className="flex gap-2">
                    {/* Skip button */}
                    <button
                        onClick={() => onProceed([])}
                        className="flex-1 bg-white border border-gray-200 text-slate-600 py-3 rounded-2xl font-semibold text-sm hover:bg-gray-50 active:scale-[0.98] transition-all"
                    >
                        Lewati
                    </button>
                    {/* Lanjutkan button */}
                    <button
                        onClick={() => onProceed(getOrderList())}
                        className="flex-[2] bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200/50 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                    >
                        Lanjutkan
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
