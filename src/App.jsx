import React, { useState, useEffect } from 'react';
import {
  Home,
  Ticket,
  User,
  ChevronLeft,
  ChevronRight,
  Star,
  Clock,
  CalendarDays,
  MapPin,
  Search,
  Settings,
  HelpCircle,
  LogOut,
  Bell,
  Armchair,
  Printer,
  Film,
  Sparkles,
  TrendingUp,
  Play,
} from 'lucide-react';
import SeatGrid from './components/SeatGrid';
import FoodMenu from './components/FoodMenu';
import PaymentSummary from './components/PaymentSummary';
import TicketCard from './components/TicketCard';
import { moviesData } from './data/movies';

// Warna badge untuk setiap genre
const genreColors = {
  Action: 'bg-red-100 text-red-700',
  Superhero: 'bg-purple-100 text-purple-700',
  Heist: 'bg-amber-100 text-amber-700',
  Drama: 'bg-sky-100 text-sky-700',
  Horror: 'bg-gray-800 text-gray-100',
  Thriller: 'bg-orange-100 text-orange-700',
  Romance: 'bg-pink-100 text-pink-700',
  'Martial Arts': 'bg-emerald-100 text-emerald-700',
  Adventure: 'bg-teal-100 text-teal-700',
  Family: 'bg-lime-100 text-lime-700',
};

const getGenreBadgeColor = (genre) =>
  genreColors[genre.trim()] || 'bg-slate-100 text-slate-600';

// =========================================================================
// HALAMAN: HOME (List Film)
// DIPINDAHKAN KE LUAR App() agar tidak di-remount setiap render
// sehingga search bar tidak kehilangan fokus saat mengetik
// =========================================================================
const HomeScreen = ({ searchQuery, setSearchQuery, moviesData, handleSelectMovie, featuredMovie }) => {
  const filteredMovies = moviesData.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-24">
      {/* ===== HEADER SECTION ===== */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 pt-6 pb-10 md:px-8 md:pt-8 md:pb-14 rounded-b-[2rem]">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-blue-200 text-sm md:text-base">
              Selamat datang,
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Hola Rama! 👋
            </h1>
          </div>
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm border border-white/30 shadow-lg">
            RM
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={18} className="text-blue-300" />
          </div>
          <input
            type="text"
            placeholder="Cari film, genre, atau aktor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/20 transition-all text-sm"
          />
        </div>
      </div>

      {/* ===== HERO / FEATURED MOVIE ===== */}
      {!searchQuery && (
        <div className="px-4 md:px-8 -mt-6">
          <div
            onClick={() => handleSelectMovie(featuredMovie)}
            className="relative rounded-2xl overflow-hidden shadow-xl cursor-pointer group active:scale-[0.98] transition-transform duration-200"
          >
            <img
              src={featuredMovie.poster}
              alt={featuredMovie.title}
              className="w-full h-44 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                <TrendingUp size={10} />
                POPULER
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-bold text-lg md:text-xl mb-1 drop-shadow-lg">
                {featuredMovie.title}
              </h3>
              <div className="flex items-center gap-3 text-sm text-gray-200">
                <span className="flex items-center gap-1">
                  <Star
                    size={12}
                    className="text-yellow-400 fill-yellow-400"
                  />
                  {featuredMovie.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {featuredMovie.duration}
                </span>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-14 h-14 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center">
                <Play size={24} className="text-white ml-1" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== DAFTAR FILM ===== */}
      <div className="px-4 md:px-8 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg md:text-xl font-bold text-slate-800 flex items-center gap-2">
            <Film size={20} className="text-blue-500" />
            {searchQuery ? 'Hasil Pencarian' : 'Sedang Tayang'}
          </h2>
          {!searchQuery && (
            <span className="text-xs text-gray-400 font-medium">
              {moviesData.length} film
            </span>
          )}
        </div>

        {filteredMovies.length === 0 ? (
          <div className="text-center py-12 text-gray-500 bg-white rounded-2xl border border-dashed border-gray-200 shadow-sm">
            <Search size={40} className="mx-auto mb-3 text-gray-300" />
            <p className="font-medium">Film tidak ditemukan</p>
            <p className="text-sm text-gray-400 mt-1">
              Coba kata kunci lain!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filteredMovies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleSelectMovie(movie)}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-gray-100/80 overflow-hidden cursor-pointer active:scale-[0.97] transition-all duration-200 group"
              >
                {/* Poster */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {/* Rating badge */}
                  <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-0.5">
                    <Star
                      size={10}
                      className="text-yellow-400 fill-yellow-400"
                    />
                    {movie.rating}
                  </div>
                </div>
                {/* Info */}
                <div className="p-3">
                  <h3 className="font-bold text-slate-800 text-sm leading-tight line-clamp-2 mb-1.5">
                    {movie.title}
                  </h3>
                  {/* Genre badges */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {movie.genre.split(',').map((g) => (
                      <span
                        key={g.trim()}
                        className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${getGenreBadgeColor(
                          g
                        )}`}
                      >
                        {g.trim()}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={10} />
                      {movie.duration}
                    </span>
                    <span className="text-xs font-bold text-blue-600">
                      Rp {(movie.price / 1000).toFixed(0)}K
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  // --- STATE ROUTING & NAVIGASI ---
  const [activeTab, setActiveTab] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [currentPage, setCurrentPage] = useState('list');
  const [pageKey, setPageKey] = useState(0);

  // --- STATE BOOKING FLOW ---
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [foodOrders, setFoodOrders] = useState([]); // Pesanan makanan/minuman opsional
  const [currentTransaction, setCurrentTransaction] = useState(null);

  // --- STATE GLOBAL: riwayat transaksi & kursi terisi ---
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('bioskop_transactions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [occupiedSeats, setOccupiedSeats] = useState(() => {
    try {
      const saved = localStorage.getItem('bioskop_occupied');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('bioskop_occupied', JSON.stringify(occupiedSeats));
  }, [occupiedSeats]);

  useEffect(() => {
    localStorage.setItem('bioskop_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const navigateTo = (page) => {
    setPageKey((k) => k + 1);
    setCurrentPage(page);
  };

  // --- HANDLER ALUR BOOKING ---
  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
    navigateTo('detail');
  };

  const handleGoToSeatSelection = () => {
    navigateTo('seat');
  };

  const handleSeatProceed = ({ showtime, seats }) => {
    setSelectedShowtime(showtime);
    setSelectedSeats(seats);
    navigateTo('food'); // Seat → Food (opsional) → Payment
  };

  // Handler: selesai memilih food (bisa kosong jika skip)
  const handleFoodProceed = (orders) => {
    setFoodOrders(orders);
    navigateTo('payment');
  };

  const handlePaymentSuccess = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
    setCurrentTransaction(transaction);

    const key = `${transaction.movie.id}-${transaction.showtime}`;
    setOccupiedSeats((prev) => ({
      ...prev,
      [key]: [...(prev[key] || []), ...transaction.seats],
    }));

    navigateTo('success');
  };

  const handleGoHome = () => {
    setSelectedMovie(null);
    setSelectedShowtime(null);
    setSelectedSeats([]);
    setFoodOrders([]);
    setCurrentTransaction(null);
    setCurrentPage('list');
    setActiveTab('home');
    setPageKey((k) => k + 1);
  };

  const showBottomNav = currentPage === 'list';

  // Film populer (rating tertinggi) untuk hero banner
  const featuredMovie = moviesData.reduce((a, b) =>
    a.rating >= b.rating ? a : b
  );

  // =========================================================================
  // HALAMAN: DETAIL FILM
  // =========================================================================
  const DetailScreen = ({ movie }) => (
    <div className="pb-24 bg-white min-h-screen">
      <div className="lg:max-w-6xl lg:mx-auto lg:flex lg:pt-8 lg:gap-12 lg:px-8">
        {/* Gambar */}
        <div className="relative h-80 lg:h-[520px] lg:w-1/3 lg:rounded-2xl overflow-hidden lg:shadow-xl">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent lg:hidden" />
          <button
            onClick={handleGoHome}
            className="absolute top-4 left-4 w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/50 transition active:scale-90"
          >
            <ChevronLeft size={22} />
          </button>
          {/* Rating badge */}
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            {movie.rating}
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5 lg:hidden">
            <h1 className="text-2xl font-extrabold text-white mb-1 drop-shadow-lg">
              {movie.title}
            </h1>
            {/* Genre badges */}
            <div className="flex flex-wrap gap-1.5">
              {movie.genre.split(',').map((g) => (
                <span
                  key={g.trim()}
                  className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-white/10"
                >
                  {g.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Konten */}
        <div className="p-5 lg:p-0 lg:w-2/3 lg:flex lg:flex-col lg:justify-center">
          <div className="hidden lg:block mb-6">
            <h1 className="text-4xl font-extrabold text-slate-800 mb-3">
              {movie.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {movie.genre.split(',').map((g) => (
                <span
                  key={g.trim()}
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${getGenreBadgeColor(
                    g
                  )}`}
                >
                  {g.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div className="flex gap-4 mb-5 pb-5 border-b border-gray-100">
            <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 font-bold text-slate-800 text-lg mb-0.5">
                <Star
                  size={18}
                  className="text-yellow-500 fill-yellow-500"
                />
                {movie.rating}
              </div>
              <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                Rating
              </span>
            </div>
            <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 font-bold text-slate-800 text-lg mb-0.5">
                <Clock size={18} className="text-blue-500" />
                {movie.duration.replace(' Menit', '')}
              </div>
              <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                Menit
              </span>
            </div>
            <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 font-bold text-slate-800 text-lg mb-0.5">
                <MapPin size={18} className="text-emerald-500" />
                1
              </div>
              <span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">
                Studio
              </span>
            </div>
          </div>

          <h3 className="font-bold text-slate-800 text-base mb-2">Sinopsis</h3>
          <p className="text-gray-500 leading-relaxed mb-6 text-sm md:text-base">
            {movie.synopsis}
          </p>

          {/* CTA Desktop */}
          <div className="hidden lg:flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100">
            <div>
              <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-medium">
                Harga Tiket
              </p>
              <p className="text-3xl font-extrabold text-blue-600">
                Rp {movie.price.toLocaleString('id-ID')}
              </p>
            </div>
            <button
              onClick={handleGoToSeatSelection}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Armchair size={20} />
              Pilih Kursi
            </button>
          </div>
        </div>
      </div>

      {/* CTA Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg p-4 border-t border-gray-100 flex items-center justify-between z-10 lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
            Harga
          </p>
          <p className="text-lg font-extrabold text-blue-600">
            Rp {movie.price.toLocaleString('id-ID')}
          </p>
        </div>
        <button
          onClick={handleGoToSeatSelection}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-7 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 active:scale-95 transition-all flex items-center gap-2"
        >
          <Armchair size={16} />
          Pilih Kursi
        </button>
      </div>
    </div>
  );

  // =========================================================================
  // HALAMAN: TIKET SAYA (History)
  // =========================================================================
  const TicketScreen = () => (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 pt-6 pb-8 md:px-8 rounded-b-[2rem]">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
          Tiket Saya
        </h1>
        <p className="text-blue-200 text-sm">
          {transactions.length} transaksi
        </p>
      </div>

      <div className="px-4 md:px-8 -mt-4">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-72 text-center bg-white rounded-2xl border border-dashed border-gray-200 shadow-sm">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <Ticket size={36} className="text-blue-300" />
            </div>
            <p className="text-gray-600 font-semibold">Belum ada tiket</p>
            <p className="text-sm text-gray-400 mt-1">
              Pesan film favoritmu sekarang!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((trx, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200"
              >
                {/* Top color strip */}
                <div className="h-1 bg-gradient-to-r from-green-400 to-emerald-500" />
                <div className="p-4">
                  <div className="flex gap-3">
                    <img
                      src={trx.movie.poster}
                      alt={trx.movie.title}
                      className="w-16 h-22 object-cover rounded-xl shadow-sm"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-bold text-slate-800 text-sm leading-tight truncate pr-2">
                          {trx.movie.title}
                        </h3>
                        <span className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                          ✓ LUNAS
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-mono mb-2">
                        {trx.id}
                      </p>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <CalendarDays
                            size={11}
                            className="text-blue-400"
                          />
                          {trx.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={11} className="text-blue-400" />
                          {trx.showtime} WIB
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Armchair size={11} className="text-blue-400" />
                          <span className="truncate">
                            {trx.seats.join(', ')}
                          </span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={11} className="text-blue-400" />
                          Studio 1
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* Footer */}
                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-blue-600">
                      Rp {trx.grandTotal.toLocaleString('id-ID')}
                    </span>
                    <button
                      onClick={() => {
                        setCurrentTransaction(trx);
                        navigateTo('success');
                      }}
                      className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 active:scale-95 transition-all"
                    >
                      <Printer size={12} />
                      Lihat & Cetak
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // =========================================================================
  // HALAMAN: PROFIL
  // =========================================================================
  const ProfileScreen = () => (
    <div className="pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-4 pt-6 pb-16 md:px-8 rounded-b-[2rem] text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Profil Saya
        </h1>
      </div>

      <div className="px-4 md:px-8 -mt-10">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-3 shadow-lg shadow-blue-200 -mt-14 border-4 border-white">
            RM
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-0.5">Rama</h2>
          <p className="text-gray-400 text-sm mb-2">Siswa Kelas XII RPL</p>
          <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 px-4 py-1.5 rounded-full text-xs font-bold border border-amber-100">
            <Sparkles size={12} />
            Member Platinum
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-5 w-full">
            <div className="bg-slate-50 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-blue-600">
                {transactions.length}
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                Transaksi
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-blue-600">
                {transactions.reduce((sum, t) => sum + t.seats.length, 0)}
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                Tiket Dibeli
              </p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {[
            {
              icon: <User size={18} />,
              label: 'Edit Profil',
              color: 'bg-blue-50 text-blue-500',
            },
            {
              icon: <Bell size={18} />,
              label: 'Notifikasi',
              color: 'bg-amber-50 text-amber-500',
            },
            {
              icon: <Settings size={18} />,
              label: 'Pengaturan',
              color: 'bg-slate-100 text-slate-500',
            },
            {
              icon: <HelpCircle size={18} />,
              label: 'Bantuan & FAQ',
              color: 'bg-teal-50 text-teal-500',
            },
          ].map((item, idx) => (
            <button
              key={idx}
              className="w-full flex items-center justify-between p-3.5 border-b border-gray-50 hover:bg-gray-50 transition-colors active:bg-gray-100"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${item.color}`}>
                  {item.icon}
                </div>
                <span className="font-medium text-sm text-slate-700">
                  {item.label}
                </span>
              </div>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          ))}
          <button className="w-full flex items-center gap-3 p-3.5 hover:bg-red-50 transition-colors active:bg-red-100 group">
            <div className="p-2 bg-red-50 rounded-xl text-red-500 group-hover:bg-red-100">
              <LogOut size={18} />
            </div>
            <span className="font-medium text-sm text-red-600">Keluar</span>
          </button>
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // RENDER UTAMA
  // =========================================================================
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <div className="w-full relative max-w-7xl mx-auto">
        <div key={pageKey} className="animate-slideIn">
          {currentPage === 'list' && (
            <>
              {activeTab === 'home' && (
                <HomeScreen
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  moviesData={moviesData}
                  handleSelectMovie={handleSelectMovie}
                  featuredMovie={featuredMovie}
                />
              )}
              {activeTab === 'tickets' && <TicketScreen />}
              {activeTab === 'profile' && <ProfileScreen />}
            </>
          )}

          {currentPage === 'detail' && selectedMovie && (
            <DetailScreen movie={selectedMovie} />
          )}

          {currentPage === 'seat' && selectedMovie && (
            <SeatGrid
              movie={selectedMovie}
              occupiedSeats={occupiedSeats}
              onProceed={handleSeatProceed}
              onBack={() => navigateTo('detail')}
            />
          )}

          {currentPage === 'food' && selectedMovie && (
            <FoodMenu
              movie={selectedMovie}
              showtime={selectedShowtime}
              seats={selectedSeats}
              onProceed={handleFoodProceed}
              onBack={() => navigateTo('seat')}
            />
          )}

          {currentPage === 'payment' && selectedMovie && (
            <PaymentSummary
              movie={selectedMovie}
              showtime={selectedShowtime}
              seats={selectedSeats}
              foodOrders={foodOrders}
              onPaymentSuccess={handlePaymentSuccess}
              onBack={() => navigateTo('food')}
            />
          )}

          {currentPage === 'success' && currentTransaction && (
            <TicketCard
              transaction={currentTransaction}
              onGoHome={handleGoHome}
            />
          )}
        </div>

        {/* BOTTOM NAVIGATION */}
        {showBottomNav && (
          <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 flex justify-around py-2 z-20 pb-safe md:px-20 lg:px-40 shadow-[0_-2px_20px_rgba(0,0,0,0.04)]">
            {[
              { id: 'home', icon: Home, label: 'Beranda' },
              { id: 'tickets', icon: Ticket, label: 'Tiket' },
              { id: 'profile', icon: User, label: 'Profil' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-0.5 w-20 py-1.5 rounded-xl transition-all duration-200 ${activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-400 hover:text-gray-600'
                  }`}
              >
                <div
                  className={`p-1.5 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-blue-50' : ''
                    }`}
                >
                  <tab.icon size={22} />
                </div>
                <span className="text-[10px] font-bold">{tab.label}</span>
                {activeTab === tab.id && (
                  <div className="w-5 h-0.5 bg-blue-600 rounded-full mt-0.5" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}