import React, { useState } from 'react';
import { Clock, ChevronLeft, Monitor, Armchair } from 'lucide-react';

// Daftar jam tayang yang tersedia
const SHOWTIMES = ['12:00', '14:30', '17:00', '20:00'];

// Label baris kursi (A-H)
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
// Jumlah kolom kursi per baris
const COLS = 8;
// Maksimal kursi yang bisa dipilih per transaksi
const MAX_SEATS = 5;

/**
 * SeatGrid - Komponen pemilihan jam tayang & kursi bioskop
 *
 * Props:
 * - movie: objek film yang dipilih
 * - occupiedSeats: object { "movieId-showtime": ["A1","B3",...] }
 * - onProceed: callback({ showtime, seats }) saat user lanjut ke pembayaran
 * - onBack: callback untuk kembali ke halaman sebelumnya
 */
export default function SeatGrid({ movie, occupiedSeats, onProceed, onBack }) {
    const [selectedShowtime, setSelectedShowtime] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Key unik untuk lookup kursi yang sudah terisi berdasarkan film + jam tayang
    const occupiedKey = `${movie.id}-${selectedShowtime}`;
    const currentOccupied = occupiedSeats[occupiedKey] || [];

    /**
     * LOGIKA VALIDASI KURSI:
     * 1. Jika kursi berstatus occupied → abaikan klik (return langsung)
     * 2. Jika kursi sudah dipilih → toggle off (hapus dari selectedSeats)
     * 3. Jika belum dipilih dan jumlah < MAX_SEATS → tambahkan
     * 4. Jika belum dipilih dan jumlah >= MAX_SEATS → tampilkan alert
     */
    const handleSeatClick = (seatId) => {
        // Cek apakah kursi sudah terisi/occupied — tidak boleh diklik
        if (currentOccupied.includes(seatId)) return;

        if (selectedSeats.includes(seatId)) {
            // Toggle off: hapus kursi yang sudah dipilih
            setSelectedSeats(selectedSeats.filter((s) => s !== seatId));
        } else if (selectedSeats.length >= MAX_SEATS) {
            // Validasi: maksimal 5 kursi per transaksi
            alert(`Maksimal ${MAX_SEATS} kursi dalam satu transaksi!`);
        } else {
            // Tambahkan kursi ke pilihan
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    /**
     * Menentukan status visual kursi:
     * - 'occupied'  → merah, tidak bisa diklik
     * - 'selected'  → biru, bisa di-toggle
     * - 'available' → abu-abu, bisa diklik
     */
    const getSeatStatus = (seatId) => {
        if (currentOccupied.includes(seatId)) return 'occupied';
        if (selectedSeats.includes(seatId)) return 'selected';
        return 'available';
    };

    // Style mapping untuk setiap status kursi
    const seatStyles = {
        available:
            'bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer active:scale-90 border border-slate-200',
        selected:
            'bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-md shadow-blue-200/50 cursor-pointer active:scale-90 ring-2 ring-blue-300/50',
        occupied:
            'bg-red-100 text-red-300 cursor-not-allowed border border-red-200',
    };

    // Harga subtotal berdasarkan jumlah kursi terpilih
    const subtotal = selectedSeats.length * movie.price;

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
                        <h1 className="font-bold text-slate-800 text-sm truncate">
                            {movie.title}
                        </h1>
                        <p className="text-[10px] text-gray-400">Pilih Jam & Kursi</p>
                    </div>
                    <div className="flex items-center gap-1 bg-blue-50 text-blue-600 text-xs font-bold px-2.5 py-1 rounded-lg">
                        <Armchair size={12} />
                        {selectedSeats.length}/{MAX_SEATS}
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-5">
                {/* === PILIHAN JAM TAYANG === */}
                <div>
                    <h2 className="font-semibold text-slate-700 text-sm mb-3 flex items-center gap-2">
                        <Clock size={16} className="text-blue-500" />
                        Pilih Jam Tayang
                    </h2>
                    <div className="grid grid-cols-4 gap-2">
                        {SHOWTIMES.map((time) => (
                            <button
                                key={time}
                                onClick={() => {
                                    setSelectedShowtime(time);
                                    setSelectedSeats([]); // Reset kursi saat ganti jam
                                }}
                                className={`py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${selectedShowtime === time
                                    ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-200/50 scale-[1.03]'
                                    : 'bg-white text-slate-600 border border-gray-200 hover:border-blue-200 hover:bg-blue-50/50'
                                    }`}
                            >
                                {time}
                            </button>
                        ))}
                    </div>
                </div>

                {/* === GRID KURSI (muncul hanya jika jam sudah dipilih) === */}
                {selectedShowtime && (
                    <div className="animate-fadeIn">
                        {/* ====== LAYAR BIOSKOP BESAR ====== */}
                        <div className="flex flex-col items-center mb-6">
                            {/* Layar utama — lengkung besar */}
                            <div className="relative w-[85%] sm:w-[80%]">
                                {/* Glow effect di belakang layar */}
                                <div className="absolute -inset-3 bg-gradient-to-b from-cyan-400/20 via-blue-400/10 to-transparent rounded-[50%] blur-xl" />
                                {/* Layar curved */}
                                <div
                                    className="relative h-10 sm:h-12 bg-gradient-to-b from-white via-gray-100 to-gray-300 rounded-b-[50%] shadow-lg border border-gray-200"
                                    style={{
                                        boxShadow: '0 4px 30px rgba(56, 189, 248, 0.25), 0 0 60px rgba(56, 189, 248, 0.08)',
                                    }}
                                >
                                    {/* Refleksi cahaya pada layar */}
                                    <div className="absolute inset-x-4 top-1 bottom-2 bg-gradient-to-b from-white/80 via-blue-50/30 to-transparent rounded-b-[50%]" />
                                </div>
                                {/* Shadow/projection di bawah layar */}
                                <div className="mx-auto w-[70%] h-3 bg-gradient-to-b from-blue-200/30 to-transparent rounded-b-full" />
                            </div>
                            <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-[0.2em] font-medium">
                                Layar Bioskop
                            </p>
                        </div>

                        {/* ====== GRID KURSI DENGAN LORONG TENGAH ====== */}
                        <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                            {ROWS.map((row, rowIdx) => {
                                // Kolom kiri: 1-4, Kolom kanan: 5-8
                                const leftCols = Array.from({ length: 4 }, (_, i) => i);
                                const rightCols = Array.from({ length: 4 }, (_, i) => i + 4);

                                return (
                                    <div key={row} className="flex items-center gap-0">
                                        {/* Label baris kiri */}
                                        <span className="w-5 sm:w-6 text-center text-[10px] font-bold text-gray-300 flex-shrink-0">
                                            {row}
                                        </span>

                                        {/* === Kursi KIRI (1-4) === */}
                                        <div className="flex gap-1 sm:gap-1.5">
                                            {leftCols.map((colIdx) => {
                                                const seatId = `${row}${colIdx + 1}`;
                                                const status = getSeatStatus(seatId);
                                                return (
                                                    <button
                                                        key={seatId}
                                                        onClick={() => handleSeatClick(seatId)}
                                                        disabled={status === 'occupied'}
                                                        title={seatId}
                                                        className={`w-8 h-9 sm:w-9 sm:h-10 rounded-t-lg rounded-b-md text-[9px] font-bold transition-all duration-150 flex flex-col items-center justify-center ${seatStyles[status]}`}
                                                    >
                                                        <Armchair size={12} className="mb-0.5 opacity-60" />
                                                        <span className="leading-none">{colIdx + 1}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* === LORONG TENGAH === */}
                                        <div className="w-6 sm:w-8 flex-shrink-0" />

                                        {/* === Kursi KANAN (5-8) === */}
                                        <div className="flex gap-1 sm:gap-1.5">
                                            {rightCols.map((colIdx) => {
                                                const seatId = `${row}${colIdx + 1}`;
                                                const status = getSeatStatus(seatId);
                                                return (
                                                    <button
                                                        key={seatId}
                                                        onClick={() => handleSeatClick(seatId)}
                                                        disabled={status === 'occupied'}
                                                        title={seatId}
                                                        className={`w-8 h-9 sm:w-9 sm:h-10 rounded-t-lg rounded-b-md text-[9px] font-bold transition-all duration-150 flex flex-col items-center justify-center ${seatStyles[status]}`}
                                                    >
                                                        <Armchair size={12} className="mb-0.5 opacity-60" />
                                                        <span className="leading-none">{colIdx + 1}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Label baris kanan */}
                                        <span className="w-5 sm:w-6 text-center text-[10px] font-bold text-gray-300 flex-shrink-0">
                                            {row}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* === LORONG LABEL === */}
                        <div className="flex justify-center mt-2 mb-1">
                            <div className="flex items-center gap-1 text-[8px] text-gray-300 uppercase tracking-widest font-medium">
                                <span>← Kiri</span>
                                <span className="mx-3 text-gray-200">|</span>
                                <span>Lorong</span>
                                <span className="mx-3 text-gray-200">|</span>
                                <span>Kanan →</span>
                            </div>
                        </div>

                        {/* === LEGENDA WARNA KURSI === */}
                        <div className="flex justify-center gap-5 mt-3 text-[10px] text-gray-500 font-medium">
                            <div className="flex items-center gap-1.5">
                                <div className="w-4 h-4 rounded-t-md rounded-b-sm bg-slate-100 border border-slate-200" />
                                <span>Tersedia</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-4 h-4 rounded-t-md rounded-b-sm bg-gradient-to-br from-blue-500 to-indigo-500" />
                                <span>Terpilih</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-4 h-4 rounded-t-md rounded-b-sm bg-red-100 border border-red-200" />
                                <span>Terisi</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* === STICKY BOTTOM SUMMARY === */}
            {selectedSeats.length > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-100 p-4 z-20 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] animate-slideUp">
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                                {selectedSeats.length} kursi dipilih
                            </p>
                            <p className="text-xs font-medium text-slate-600 truncate max-w-[180px]">
                                {selectedSeats.sort().join(', ')}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                                Subtotal
                            </p>
                            <p className="text-lg font-extrabold text-blue-600">
                                Rp {subtotal.toLocaleString('id-ID')}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() =>
                            onProceed({
                                showtime: selectedShowtime,
                                seats: [...selectedSeats].sort(),
                            })
                        }
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200/50 active:scale-[0.98] transition-all"
                    >
                        Lanjutkan ke Pembayaran
                    </button>
                </div>
            )}
        </div>
    );
}
